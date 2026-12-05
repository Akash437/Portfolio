import { asset, site } from '../site';
import { ContactBlock, ResumeButton } from '../components/ui';

export default function About() {
  return (
    <>
      <div className={`section container about-grid${site.profilePhoto ? ' has-portrait' : ''}`}>
        <div className="about-intro">
          {site.profilePhoto && (
            <img className="about-portrait" src={asset(site.profilePhoto)} alt={`Portrait of ${site.name}`} />
          )}
          <div className="eyebrow accent">About</div>
          <h1 className="page-title">The person behind the projects.</h1>
        </div>
        <div className="prose">
          <p>
            I'm {site.name}, a Senior Game Engineer at [x]cube LABS, part of PurpleTalk, by day and an independent game
            developer by night. Based in {site.location}, I build my own projects and bring game ideas to life.
          </p>
          <p>
            I enjoy taking a game from its first spark through to a playable experience, working across gameplay,
            systems, tools, and the worlds that make an idea feel real.
          </p>
          <p>
            This site is a living collection of things I've shipped, things I'm building and experiments that teach me
            something new. I also publish as {site.signature}.
          </p>
          <div className="skills">
            {site.skills.map((s) => (
              <span key={s} className="tag">{s}</span>
            ))}
          </div>
          <div className="actions">
            <ResumeButton primary />
          </div>
        </div>
      </div>
      {site.experience.length > 0 && (
        <section className="section container experience-section" aria-labelledby="experience-title">
          <div className="eyebrow accent">Experience</div>
          <h2 id="experience-title">Professional experience.</h2>
          <div className="experience-list">
            {site.experience.map((job) => (
              <article className="experience-card" key={`${job.company}-${job.role}-${job.period}`}>
                <div className="experience-heading">
                  <div>
                    <h3>{job.company}</h3>
                    <p>{job.role}</p>
                  </div>
                  <span className="meta">{job.period}</span>
                </div>
                {job.contributions.length > 0 && (
                  <ul>
                    {job.contributions.map((contribution) => (
                      <li key={typeof contribution === 'string' ? contribution : contribution.text}>
                        {typeof contribution === 'string' ? contribution : (
                          <>
                            {contribution.text}{' '}
                            <a className="experience-link" href={contribution.link.url} target="_blank" rel="noreferrer noopener">
                              {contribution.link.label} <span aria-hidden>↗</span>
                            </a>
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
                {job.projectUrl && (
                  <a className="btn experience-sample" href={job.projectUrl} target="_blank" rel="noreferrer noopener">
                    View project <span aria-hidden>↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
      <ContactBlock />
    </>
  );
}
