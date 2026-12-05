import { useState } from 'react';
import type { Project, ProjectSlide } from '../content';
import { asset } from '../site';
import { Cover } from './ui';

export function youtubeEmbed(url: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
  const host = parsed.hostname.toLowerCase();
  let id: string | null = null;
  if (host === 'youtu.be') {
    id = parsed.pathname.split('/')[1];
  } else if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'www.youtube-nocookie.com'].includes(host)) {
    const parts = parsed.pathname.split('/');
    id = parts[1] === 'embed' || parts[1] === 'shorts' ? parts[2] : parsed.searchParams.get('v');
  }
  if (!id || !/^[\w-]{11}$/.test(id)) return null;
  const timestamp = parsed.searchParams.get('t') ?? parsed.searchParams.get('start');
  if (timestamp === null) return `https://www.youtube-nocookie.com/embed/${id}`;
  const match = /^(\d+)s?$/.exec(timestamp);
  if (!match || !Number.isSafeInteger(Number(match[1]))) return null;
  return `https://www.youtube-nocookie.com/embed/${id}?start=${Number(match[1])}`;
}

export function youtubeWatchUrl(url: string): string | null {
  const embed = youtubeEmbed(url);
  if (!embed) return null;
  const parsed = new URL(embed);
  const id = parsed.pathname.split('/').pop();
  const start = parsed.searchParams.get('start');
  return id ? `https://www.youtube.com/watch?v=${id}${start === null ? '' : `&t=${start}s`}` : null;
}

function projectSlides(project: Project): ProjectSlide[] {
  if (project.slides) return project.slides;
  const slides: ProjectSlide[] = [];
  if (project.video) slides.push({ type: 'video', src: project.video });
  if (project.cover) slides.push({ type: 'image', src: project.cover, alt: `${project.title} cover` });
  project.gallery.forEach((src, index) => {
    slides.push({ type: 'image', src, alt: `${project.title} screenshot ${index + 1}` });
  });
  return slides;
}

export default function MediaCarousel({ project }: { project: Project }) {
  const slides = projectSlides(project);
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  const embed = slide?.type === 'video' ? youtubeEmbed(slide.src) : null;
  const watchUrl = slide?.type === 'video' ? youtubeWatchUrl(slide.src) : null;

  if (!slide) return <Cover project={project} ratio="16 / 9" />;

  return (
    <section className="media-carousel" aria-label={`${project.title} media`} aria-roledescription="carousel">
      <div className="carousel-stage" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}`}>
        {slide.type === 'image' ? (
          <img src={asset(slide.src)} alt={slide.alt} />
        ) : embed ? (
          <iframe
            src={embed}
            title={`${project.title} video ${index + 1}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <p className="carousel-error">This video URL is not a valid YouTube link: {slide.src}</p>
        )}
      </div>
      {(slides.length > 1 || watchUrl) && (
        <div className="carousel-controls">
          {slides.length > 1 && (
            <>
              <button type="button" className="chip" onClick={() => setIndex((index + slides.length - 1) % slides.length)}>
                ← Previous
              </button>
              <div className="carousel-pagination" role="group" aria-label="Choose slide">
                {slides.map((item, i) => (
                  <button
                    type="button"
                    key={`${item.type}-${i}`}
                    className="carousel-page"
                    aria-label={`Show ${item.type} slide ${i + 1}`}
                    aria-current={i === index ? 'true' : undefined}
                    onClick={() => setIndex(i)}
                  >
                    <span aria-hidden="true" />
                  </button>
                ))}
              </div>
              <span className="meta carousel-count" aria-live="polite">{index + 1} / {slides.length}</span>
              <button type="button" className="chip" onClick={() => setIndex((index + 1) % slides.length)}>
                Next →
              </button>
            </>
          )}
          {watchUrl && (
            <a className="chip" href={watchUrl} target="_blank" rel="noreferrer noopener">
              Watch on YouTube ↗
            </a>
          )}
        </div>
      )}
    </section>
  );
}
