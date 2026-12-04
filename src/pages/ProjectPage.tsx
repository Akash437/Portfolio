import { Link, Navigate, useParams } from 'react-router-dom';
import { bySlug, typeLabel } from '../content';
import { asset, site } from '../site';
import Demo from '../components/Demo';
import MediaCarousel, { youtubeEmbed, youtubeWatchUrl } from '../components/MediaCarousel';
import { Cover, Markdown, Meta } from '../components/ui';

export default function ProjectPage() {
  const { slug = '' } = useParams();
  const p = bySlug(slug);

  if (!p) {
    return (
      <div className="section container">
        <h1 className="page-title">Project not found</h1>
        <Link className="text-link" to={site.sections.work ? '/work' : '/'}>Back to {site.sections.work ? 'work' : 'home'} ↗</Link>
      </div>
    );
  }

  const enabled = p.type === 'art' ? site.sections.art
    : p.type === 'experiment' ? site.sections.playground
    : site.sections.work;
  if (!enabled) return <Navigate to="/" replace />;

  if (p.type === 'art') {
    return <Navigate to={`/art?model=${encodeURIComponent(p.slug)}`} replace />;
  }

  const back = p.type === 'experiment' ? '/playground' : '/work';
  const embed = p.video ? youtubeEmbed(p.video) : null;
  const watchUrl = p.video ? youtubeWatchUrl(p.video) : null;
  const hasCarousel = p.type === 'game' || p.type === 'tool';
  const facts: [string, string | undefined][] = [
    ['Type', typeLabel[p.type]],
    ['Status', p.status],
    ['Year', p.year ? String(p.year) : undefined],
    ['Platform', p.platforms.join(', ') || undefined],
    ['Engine', p.engine],
    ['Tools', p.tools.join(', ') || undefined],
  ];

  return (
    <article className="section container project">
      <Link className="text-link" to={back}>← Back</Link>
      <header className="project-head">
        <h1 className="page-title">{p.title}</h1>
        <p className="lead">{p.summary}</p>
        {p.links.length > 0 && (
          <div className="actions">
            {p.links.map((l, i) => (
              <a key={l.url} className={`btn${i === 0 ? ' primary' : ''}`} href={l.url} target="_blank" rel="noreferrer noopener">
                {l.label} <span aria-hidden>↗</span>
              </a>
            ))}
          </div>
        )}
      </header>

      {hasCarousel ? (
        <MediaCarousel key={p.slug} project={p} />
      ) : p.demo ? (
        <Demo project={p} />
      ) : embed ? (
        <>
          <div className="video">
            <iframe
              src={embed}
              title={`${p.title} video`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          {watchUrl && (
            <a className="text-link" href={watchUrl} target="_blank" rel="noreferrer noopener">
              Watch on YouTube ↗
            </a>
          )}
        </>
      ) : (
        <Cover project={p} ratio="16 / 9" />
      )}

      {hasCarousel && p.demo && (
        <div className="project-demo">
          <Demo project={p} />
        </div>
      )}

      <div className="project-grid">
        <dl className="facts">
          {facts.filter(([, v]) => v).map(([k, v]) => (
            <div key={k} className="spec-row"><dt>{k}</dt><dd>{v}</dd></div>
          ))}
          {p.tags.length > 0 && (
            <div className="spec-row"><dt>Tags</dt><dd><Meta>{p.tags.join(' · ')}</Meta></dd></div>
          )}
        </dl>
        <div>{p.body && <Markdown>{p.body}</Markdown>}</div>
      </div>

      {!hasCarousel && p.gallery.length > 0 && (
        <div className="gallery">
          {p.gallery.map((g, i) => (
            <img key={g} src={asset(g)} alt={`${p.title} screenshot ${i + 1}`} loading="lazy" />
          ))}
        </div>
      )}
    </article>
  );
}
