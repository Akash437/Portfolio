import { useState } from 'react';
import { byType } from '../content';
import { ProjectCard, SectionHead } from '../components/ui';

const filters = [
  { id: 'all', label: 'All work' },
  { id: 'game', label: 'Games' },
  { id: 'tool', label: 'Tools & assets' },
] as const;

export default function Work() {
  const [filter, setFilter] = useState<(typeof filters)[number]['id']>('all');
  const items = [...byType('game'), ...byType('tool')].filter((p) => filter === 'all' || p.type === filter);

  return (
    <div className="section container">
      <SectionHead kicker="Work" title="Games, tools & assets." note="Android, itch.io, Steam and Unity Asset Store projects." />
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map((f) => (
          <button key={f.id} className="chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
            {f.label}
          </button>
        ))}
      </div>
      <div className="grid cols-3">
        {items.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
      {items.length === 0 && <p className="muted">Nothing here yet.</p>}
    </div>
  );
}
