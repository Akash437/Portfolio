import { lazy, Suspense, useState } from 'react';
import { Cover, Meta } from './ui';
import MediaCarousel from './MediaCarousel';
import type { Project } from '../content';

// Load three.js only when the gallery is opened.
const ModelViewer = lazy(() => import('./ModelViewer'));

function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function Viewer({ project }: { project: Project }) {
  const [supported] = useState(webglAvailable);
  const showModel = project.modelAccess === 'free' && Boolean(project.model);

  return (
    <div className={`viewer viewer--stacked${showModel ? '' : ' viewer--media'}`}>
      <div className="viewer-stage">
        {!showModel ? (
          <MediaCarousel project={project} />
        ) : supported ? (
          <Suspense fallback={<div className="viewer-loading">Loading viewer…</div>}>
            <ModelViewer project={project} />
          </Suspense>
        ) : (
          <>
            <Cover project={project} ratio="16 / 10" />
            <div className="viewer-overlay">
              <p className="viewer-note">WebGL isn't available in this browser, so the interactive viewer is disabled.</p>
            </div>
          </>
        )}
      </div>
      <aside className="viewer-info">
        <div className="eyebrow accent">3D asset</div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <dl className="spec">
          {project.status && (
            <div className="spec-row">
              <dt>Status</dt>
              <dd>{project.status}</dd>
            </div>
          )}
          {project.platforms.length > 0 && (
            <div className="spec-row">
              <dt>Platform</dt>
              <dd>{project.platforms.join(', ')}</dd>
            </div>
          )}
          {project.engine && (
            <div className="spec-row">
              <dt>Engine</dt>
              <dd>{project.engine}</dd>
            </div>
          )}
          {project.tools.length > 0 && (
            <div className="spec-row">
              <dt>Tools</dt>
              <dd>{project.tools.join(', ')}</dd>
            </div>
          )}
          {project.tags.length > 0 && (
            <div className="spec-row">
              <dt>Tags</dt>
              <dd>{project.tags.join(' · ')}</dd>
            </div>
          )}
          {Object.entries(project.modelInfo).map(([k, v]) => (
            <div key={k} className="spec-row">
              <dt>{k}</dt>
              <dd>{String(v)}</dd>
            </div>
          ))}
        </dl>
        {project.year && <Meta>{project.year}</Meta>}
      </aside>
    </div>
  );
}
