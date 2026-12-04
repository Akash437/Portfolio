import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, OrbitControls, RoundedBox, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { asset } from '../site';
import type { Project } from '../content';

const BG = '#ffffff';
const TARGET: [number, number, number] = [0, 0.9, 0];

const VIEWS: Record<string, [number, number, number]> = {
  Default: [3.6, 2.2, 4.6],
  Front: [0, 1.4, 5.6],
  Side: [5.6, 1.4, 0],
  Back: [0, 1.4, -5.6],
  Top: [0, 6.2, 0.6],
};
type ViewName = 'Default' | 'Front' | 'Side' | 'Back' | 'Top';

/** A circular floor that curves into a continuous wall around the model. */
function Cyclorama() {
  const geometry = useMemo(() => {
    const flatRadius = 12;
    const curveRadius = 5;
    const segments = 128;
    const profile: [number, number][] = [[0, 0], [flatRadius, 0]];
    for (let i = 1; i <= 32; i++) {
      const a = (i / 32) * (Math.PI / 2);
      profile.push([flatRadius + curveRadius * Math.sin(a), curveRadius * (1 - Math.cos(a))]);
    }
    profile.push([flatRadius + curveRadius, 24]);

    const pos: number[] = [];
    const idx: number[] = [];
    profile.forEach(([radius, y]) => {
      for (let i = 0; i < segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        pos.push(radius * Math.cos(angle), y, radius * Math.sin(angle));
      }
    });
    for (let i = 0; i < profile.length - 1; i++) {
      for (let j = 0; j < segments; j++) {
        const a = i * segments + j;
        const b = i * segments + (j + 1) % segments;
        const c = a + segments;
        const d = b + segments;
        idx.push(a, b, c, b, d, c);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} receiveShadow>
      <shadowMaterial transparent opacity={0.16} />
    </mesh>
  );
}

function GlbModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const root = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = 2.6 / Math.max(size.x, size.y, size.z, 0.0001);
    const wrap = new THREE.Group();
    clone.position.set(-center.x, -box.min.y, -center.z);
    wrap.add(clone);
    wrap.scale.setScalar(scale);
    return wrap;
  }, [scene]);

  return <primitive object={root} />;
}

const shapeFor = (p: Project) =>
  p.tags.includes('vehicle') ? 0 : p.tags.includes('environment') ? 2 : 1;

/** Shown until a real GLB is attached to the project. */
function PlaceholderModel({ shape }: { shape: number }) {
  const paint = { roughness: 0.4, metalness: 0.15 };
  return (
    <group>
      {shape === 0 && (
        <>
          <RoundedBox args={[2.4, 0.6, 1.1]} radius={0.18} position={[0, 0.65, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#c5f36a" {...paint} />
          </RoundedBox>
          <RoundedBox args={[1.2, 0.5, 0.95]} radius={0.16} position={[-0.1, 1.15, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#e9eadf" roughness={0.2} metalness={0.3} />
          </RoundedBox>
          {[[-0.8, 0.35], [0.8, 0.35]].flatMap(([x, y]) =>
            [-0.55, 0.55].map((z) => (
              <mesh key={`${x}${z}`} position={[x, y, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.33, 0.33, 0.22, 28]} />
                <meshStandardMaterial color="#1b1c19" roughness={0.8} />
              </mesh>
            )),
          )}
        </>
      )}
      {shape === 1 && (
        <mesh position={[0, 1.1, 0]} castShadow receiveShadow>
          <torusKnotGeometry args={[0.7, 0.24, 160, 24]} />
          <meshStandardMaterial color="#c5f36a" {...paint} />
        </mesh>
      )}
      {shape === 2 && (
        <>
          <mesh position={[-0.7, 0.5, 0.1]} castShadow receiveShadow>
            <boxGeometry args={[0.9, 1, 0.9]} />
            <meshStandardMaterial color="#d8d9cc" roughness={0.7} />
          </mesh>
          <mesh position={[0.5, 0.9, -0.2]} castShadow receiveShadow>
            <cylinderGeometry args={[0.35, 0.45, 1.8, 24]} />
            <meshStandardMaterial color="#c5f36a" {...paint} />
          </mesh>
          <mesh position={[0.2, 0.25, 0.8]} castShadow receiveShadow>
            <sphereGeometry args={[0.45, 32, 24]} />
            <meshStandardMaterial color="#8f9285" roughness={0.6} />
          </mesh>
        </>
      )}
    </group>
  );
}

function CameraRig({ view }: { view: { name: ViewName; n: number } }) {
  const controls = useThree((s) => s.controls) as any;
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    if (!controls) return;
    camera.position.set(...VIEWS[view.name]);
    controls.target.set(...TARGET);
    controls.update();
  }, [view, controls, camera]);
  return null;
}

function Scene({ project, autoRotate, view, onInteract }: {
  project: Project;
  autoRotate: boolean;
  view: { name: ViewName; n: number };
  onInteract: (active: boolean) => void;
}) {
  return (
    <>
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 18, 40]} />
      <hemisphereLight args={['#f1f0e9', '#494b42', 1]} />
      <directionalLight
        position={[4, 7, 5]}
        intensity={2.4}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-camera-near={1}
        shadow-camera-far={25}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-radius={4}
      />
      <directionalLight position={[-6, 3, 3]} intensity={0.8} color="#dfe6ff" />
      <directionalLight position={[-2, 4, -6]} intensity={1.1} color="#fff1dc" />
      <Environment resolution={256} environmentIntensity={0.8}>
        <Lightformer form="rect" intensity={2.2} position={[0, 6, 2]} scale={[10, 6, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={0.8} position={[-6, 2, 2]} scale={[4, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={0.8} position={[6, 2, -2]} scale={[4, 6, 1]} rotation-y={-Math.PI / 2} />
      </Environment>

      <Cyclorama />
      <Suspense fallback={null}>
        {project.model ? (
          <GlbModel url={asset(project.model)} />
        ) : (
          <PlaceholderModel shape={shapeFor(project)} />
        )}
      </Suspense>
      <ContactShadows position={[0, 0.002, 0]} opacity={0.55} scale={9} blur={2.6} far={2.5} resolution={512} />

      <OrbitControls
        makeDefault
        target={TARGET}
        enableDamping
        enablePan={false}
        minDistance={2.5}
        maxDistance={9}
        maxPolarAngle={Math.PI / 2 - 0.04}
        autoRotate={autoRotate}
        autoRotateSpeed={0.8}
        onStart={() => onInteract(true)}
        onEnd={() => onInteract(false)}
      />
      <CameraRig view={view} />
    </>
  );
}

export default function ModelViewer({ project }: { project: Project }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<{ name: ViewName; n: number }>({ name: 'Default', n: 0 });
  const [fullscreen, setFullscreen] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [resumeAt, setResumeAt] = useState(0);
  const reduced = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === wrapRef.current);
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  // Resume the slow idle rotation a few seconds after the last interaction.
  useEffect(() => {
    if (!resumeAt) return;
    const t = setTimeout(() => setInteracting(false), 3500);
    return () => clearTimeout(t);
  }, [resumeAt]);

  const handleInteract = (active: boolean) => {
    if (active) setInteracting(true);
    else setResumeAt(Date.now());
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void wrapRef.current?.requestFullscreen?.();
  };

  return (
    <div className="viewer-canvas" ref={wrapRef}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [...VIEWS.Default], fov: 35 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        aria-label={`Interactive 3D view of ${project.title}. Drag to rotate, scroll to zoom.`}
      >
        <Scene
          project={project}
          autoRotate={!interacting && !reduced}
          view={view}
          onInteract={handleInteract}
        />
      </Canvas>

      <div className="viewer-toolbar" role="toolbar" aria-label="Viewer controls">
        <div className="viewer-group">
          {(Object.keys(VIEWS) as ViewName[]).map((name) => (
            <button
              key={name}
              type="button"
              className="chip"
              onClick={() => setView({ name, n: view.n + 1 })}
            >
              {name === 'Default' ? 'Reset' : name}
            </button>
          ))}
        </div>
        <div className="viewer-group">
          <button type="button" className="chip" onClick={toggleFullscreen}>
            {fullscreen ? 'Exit full screen' : 'Full screen'}
          </button>
        </div>
      </div>
      <p className="viewer-hint">Drag to rotate · scroll or pinch to zoom</p>
    </div>
  );
}
