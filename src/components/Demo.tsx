import { useState } from 'react';
import { asset } from '../site';
import { Cover } from './ui';
import type { Project } from '../content';

export default function Demo({ project }: { project: Project }) {
  const [running, setRunning] = useState(false);
  if (!project.demo) return null;
  const { url, controls, note } = project.demo;

  return (
    <div className="demo">
      <div className="demo-stage">
        {running ? (
          <iframe src={asset(url)} title={`${project.title} demo`} allow="fullscreen; gamepad" loading="lazy" />
        ) : (
          <>
            <Cover project={project} ratio="16 / 9" />
            <div className="viewer-overlay">
              <button type="button" className="btn primary" onClick={() => setRunning(true)}>
                Launch demo <span aria-hidden>▶</span>
              </button>
            </div>
          </>
        )}
      </div>
      <div className="demo-info">
        {controls && (
          <p>
            <span className="eyebrow accent">Controls</span>
            <br />
            {controls}
          </p>
        )}
        {note && <p className="meta">{note}</p>}
        <div className="demo-actions">
          {running && (
            <button type="button" className="btn" onClick={() => setRunning(false)}>Stop demo</button>
          )}
          <a className="btn" href={asset(url)} target="_blank" rel="noreferrer noopener">Open in new tab ↗</a>
        </div>
      </div>
    </div>
  );
}
