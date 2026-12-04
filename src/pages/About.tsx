import { site } from '../site';
import { ContactBlock, ResumeButton } from '../components/ui';

export default function About() {
  return (
    <>
      <div className="section container about-grid">
        <div>
          <div className="eyebrow accent">About</div>
          <h1 className="page-title">The person behind the projects.</h1>
        </div>
        <div className="prose">
          <p>
            I'm {site.name}, an independent game developer and 3D artist based in {site.location}. I enjoy building
            interactive experiences and understanding how things work — from the feel of a gameplay mechanic to the
            systems and tools behind it.
          </p>
          <p>
            I work across game development, 3D art and creative technology. I like moving between making a playable
            prototype, building a useful tool and creating the world or object that brings an idea to life.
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
      <ContactBlock />
    </>
  );
}
