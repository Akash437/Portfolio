import { Link } from 'react-router-dom';
import { byType, projects } from '../content';
import { asset, site } from '../site';
import { ContactBlock, Cover, ProjectCard, ResumeButton, SectionHead } from '../components/ui';

export default function Home() {
  const featured = projects.filter((p) => p.featured && (p.type === 'game' || p.type === 'tool'));
  const [lead, ...rest] = featured.length ? featured : byType('game');
  const art = byType('art').slice(0, 3);
  const play = byType('experiment').slice(0, 4);
  const showWork = site.sections.work && Boolean(lead);
  const showArt = site.sections.art && art.length > 0;
  const showPlayground = site.sections.playground && play.length > 0;
  const sectionNumber = (n: number) => String(n).padStart(2, '0');

  return (
    <>
      <section className="hero container">
        <div className="eyebrow accent">Senior Game Engineer · PurpleTalk</div>
        <h1>
          Game engineer<span className="accent">.</span>
          <br />
          <em>Indie developer after hours.</em>
        </h1>
        <p className="lead">
          I'm a Senior Game Engineer at PurpleTalk. After hours, I bring the game ideas in my head to life, turning
          them into playable experiences.
        </p>
        <div className="actions">
          {site.sections.work && <Link className="btn primary" to="/work">Explore my work <span aria-hidden>↘</span></Link>}
          <ResumeButton />
        </div>
      </section>

      {showWork && lead && (
        <section className="section container">
          <SectionHead
            kicker={`${sectionNumber(1)} / Selected work`}
            title="Things I've made."
            note="Games, tools and assets. Each one is a different problem to solve."
            to="/work"
            cta="All work"
          />
          <div className="featured">
            <ProjectCard project={lead} className="large" ratio="16 / 9" />
            <div className="featured-side">
              {rest.slice(0, 2).map((p) => (
                <ProjectCard key={p.slug} project={p} ratio="16 / 8" />
              ))}
            </div>
          </div>
        </section>
      )}

      {showArt && (
        <section className="section alt">
          <div className="container">
            <SectionHead
              kicker={`${sectionNumber(1 + Number(showWork))} / 3D art`}
              title="3D Art & Models"
              note="Models presented in a small studio. Open one to inspect it in 3D."
              to="/art"
              cta="Gallery"
            />
            <div className="grid cols-3">
              {art.map((p) => (
                <Link key={p.slug} to={`/art?model=${encodeURIComponent(p.slug)}`} className="card art-card">
                  <Cover project={p} ratio="4 / 3" />
                  <div className="card-body">
                    <h3>{p.title}</h3>
                    <span className="meta">{p.tags.join(' · ')}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {showPlayground && (
        <section className="section container">
          <SectionHead
            kicker={`${sectionNumber(1 + Number(showWork) + Number(showArt))} / Playground`}
            title="Experiments you can try."
            note="Small interactive builds and technical explorations."
            to="/playground"
            cta="Playground"
          />
          <div className="grid cols-2">
            {play.map((p) => (
              <ProjectCard key={p.slug} project={p} ratio="16 / 9" />
            ))}
          </div>
        </section>
      )}

      {site.sections.about && <section className="section container about-teaser">
        <div>
          {site.profilePhoto && (
            <img className="about-teaser-photo" src={asset(site.profilePhoto)} alt={`Portrait of ${site.name}`} />
          )}
          <div className="eyebrow accent">{sectionNumber(1 + Number(showWork) + Number(showArt) + Number(showPlayground))} / About</div>
          <h2>The person behind the projects.</h2>
        </div>
        <div>
          <p className="lead">
            I'm {site.name}, a Senior Game Engineer at PurpleTalk and an independent game developer after hours. I turn
            ideas into playable experiences while continuing to grow as a game engineer.
          </p>
          <div className="actions">
            <Link className="btn" to="/about">More about me <span aria-hidden>↗</span></Link>
            <ResumeButton />
          </div>
        </div>
      </section>}

      <ContactBlock />
    </>
  );
}
