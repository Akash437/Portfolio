import { byType } from '../content';
import { ProjectCard, SectionHead } from '../components/ui';

export default function Playground() {
  const items = byType('experiment');
  return (
    <div className="section container">
      <SectionHead
        kicker="Playground"
        title="Experiments you can try."
        note="Demos never start on their own. Press launch when you're ready."
      />
      <div className="grid cols-2">
        {items.map((p) => (
          <ProjectCard key={p.slug} project={p} ratio="16 / 9" />
        ))}
      </div>
      {items.length === 0 && <p className="muted">No experiments added yet.</p>}
    </div>
  );
}
