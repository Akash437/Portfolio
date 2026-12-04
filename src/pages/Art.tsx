import { useSearchParams } from 'react-router-dom';
import { byType } from '../content';
import Viewer from '../components/Viewer';
import { asset } from '../site';
import { Cover, Markdown, SectionHead } from '../components/ui';

export default function Art() {
  const items = byType('art');
  const [searchParams, setSearchParams] = useSearchParams();
  const current = items.find((p) => p.slug === searchParams.get('model')) ?? items[0];

  return (
    <div className="section container">
      <SectionHead
        kicker="3D art"
        title="3D Art & Models"
        note="Select an object to explore it in 3D. Only the selected model loads."
      />
      {current && (
        <div className="art-gallery">
          <div className="art-gallery-main">
            <Viewer key={current.slug} project={current} />
            {current.links.length > 0 && (
              <div className="actions">
                {current.links.map((link) => (
                  <a key={link.url} className="btn" href={link.url} target="_blank" rel="noreferrer noopener">
                    {link.label} <span aria-hidden>↗</span>
                  </a>
                ))}
              </div>
            )}
            {current.body && <div className="art-gallery-details"><Markdown>{current.body}</Markdown></div>}
            {current.gallery.length > 0 && (
              <div className="gallery">
                {current.gallery.map((image, i) => (
                  <img key={image} src={asset(image)} alt={`${current.title} screenshot ${i + 1}`} loading="lazy" />
                ))}
              </div>
            )}
          </div>
          <aside className="art-gallery-list" aria-label="3D artworks">
            <div className="eyebrow accent">All works / {items.length}</div>
            <div className="art-gallery-tiles">
              {items.map((p) => (
                <button
                  type="button"
                  key={p.slug}
                  className="card art-card as-button art-gallery-tile"
                  aria-pressed={current.slug === p.slug}
                  onClick={() => setSearchParams({ model: p.slug }, { replace: true })}
                >
                  <Cover project={p} ratio="4 / 3" />
                  <div className="card-body">
                    <h3>{p.title}</h3>
                    <span className="meta">{p.tags.join(' · ')}</span>
                  </div>
                </button>
              ))}
            </div>
          </aside>
        </div>
      )}
      {items.length === 0 && <p className="muted">No 3D work added yet.</p>}
    </div>
  );
}
