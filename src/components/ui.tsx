import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { asset, site } from '../site';
import { type Project, typeLabel } from '../content';

export function Cover({ project, ratio = '16 / 10' }: { project: Project; ratio?: string }) {
  return (
    <div className="media" style={{ aspectRatio: ratio }}>
      {project.cover ? (
        <img src={asset(project.cover)} alt={`${project.title} preview`} loading="lazy" />
      ) : (
        <div className="media-placeholder" aria-hidden="true">
          <span>{project.title}</span>
        </div>
      )}
    </div>
  );
}

export function Meta({ children }: { children: React.ReactNode }) {
  return <span className="meta">{children}</span>;
}

export function ProjectCard({ project, className = '', ratio }: { project: Project; className?: string; ratio?: string }) {
  const label = project.platforms[0] ?? typeLabel[project.type];
  return (
    <article className={`card ${className}`}>
      <Link to={`/p/${project.slug}`} className="card-link" aria-label={project.title}>
        <Cover project={project} ratio={ratio} />
        <div className="card-body">
          <div className="card-top">
            <span className="tag">{[typeLabel[project.type], project.engine].filter(Boolean).join(' / ')}</span>
            <Meta>{project.year}</Meta>
          </div>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <span className="text-link">
            {project.type === 'experiment' && project.demo ? 'Launch demo' : 'View project'} <span aria-hidden>↗</span>
          </span>
          <span className="sr-only"> ({label})</span>
        </div>
      </Link>
    </article>
  );
}

export function SectionHead({ kicker, title, note, to, cta }: { kicker: string; title: string; note?: string; to?: string; cta?: string }) {
  return (
    <div className="section-head">
      <div>
        <div className="eyebrow accent">{kicker}</div>
        <h2>{title}</h2>
      </div>
      <div className="section-aside">
        {note && <p className="section-note">{note}</p>}
        {to && (
          <Link className="text-link" to={to}>
            {cta ?? 'See all'} <span aria-hidden>↗</span>
          </Link>
        )}
      </div>
    </div>
  );
}

export function ResumeButton({ primary = false }: { primary?: boolean }) {
  return (
    <a className={`btn${primary ? ' primary' : ''}`} href={asset(site.resume)} download>
      Download resume <span aria-hidden>↓</span>
    </a>
  );
}

export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose">
      <ReactMarkdown
        components={{
          a: ({ href, children: c }) => (
            <a href={href} target="_blank" rel="noreferrer noopener">{c}</a>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

export function ContactBlock() {
  if (!site.sections.contact) return null;
  const linkedin = site.social.find((social) => social.label === 'LinkedIn');

  return (
    <div id="contact" className="contact">
      <div className="container">
        <div className="eyebrow">Have something interesting in mind?</div>
        <h2>Let's make something worth playing.</h2>
        <div className="contact-details">
          <p>Email: {site.email}</p>
          {linkedin && <p>LinkedIn: <a href={linkedin.url} target="_blank" rel="noreferrer noopener">{linkedin.url}</a></p>}
        </div>
        <div className="contact-actions">
          <a className="btn" href={asset(site.resume)} download>Download resume <span aria-hidden>↓</span></a>
        </div>
      </div>
    </div>
  );
}
