import { useMemo, useState } from 'react';
import { categories, projects, type Category } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { PageHeader } from '../components/PageHeader';
import { gehe } from '../lib/route';

export function Projects() {
  const [aktiv, setAktiv] = useState<Category | 'all'>('all');

  const liste = useMemo(() => {
    const gefiltert = aktiv === 'all' ? projects : projects.filter((p) => p.category === aktiv);
    return [...gefiltert].sort((a, b) => b.year.localeCompare(a.year));
  }, [aktiv]);

  const mitBild = projects.filter((p) => p.shots?.desktop).length;

  return (
    <div className="seite">
      <PageHeader
        nr="02"
        label={`${projects.length} Projekte`}
        title="Was ich gebaut habe, und was es gelöst hat."
        intro="Jede Anwendung hier läuft auf eigener Infrastruktur. Die Bilder stammen aus den laufenden Instanzen, nicht aus einem Design-Werkzeug."
      />

      <div className="chipreihe reveal" role="group" aria-label="Nach Art filtern">
        {categories.map((c) => {
          const zahl = c.id === 'all' ? projects.length : projects.filter((p) => p.category === c.id).length;
          return (
            <button
              key={c.id}
              className="chip"
              aria-pressed={aktiv === c.id}
              onClick={() => setAktiv(c.id)}
            >
              {c.label}
              <span className="chip__zahl">{zahl}</span>
            </button>
          );
        })}
      </div>

      <div className="praster">
        {liste.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={() => gehe({ name: 'projekt', id: p.id })} />
        ))}
      </div>

      <p className="leise" style={{ fontSize: 'var(--text-s)', maxWidth: '42rem' }}>
        {mitBild} von {projects.length} Projekten haben laufende Demo-Zugänge. Wo nur Bilder stehen, läuft
        die Anwendung intern — der Stand ist derselbe.
      </p>
    </div>
  );
}
