import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../data/projects';
import { Cover } from './Cover';
import { ProjektBild } from './ProjektBild';

const statusText: Record<Project['status'], string> = {
  live: 'läuft live',
  intern: 'intern',
  archiv: 'Archiv',
};

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <button className="pkarte reveal" onClick={onOpen} aria-label={`${project.title} — Details`}>
      <div className="pkarte__bild">
        {project.shots?.desktop ? (
          <ProjektBild
            hell={project.shots.desktop}
            dunkel={project.shots.desktopDunkel}
            alt={`${project.title}, Desktopansicht`}
          />
        ) : (
          <Cover project={project} compact />
        )}
        <div className="pkarte__marken">
          <span className={`marke-chip${project.status === 'live' ? ' marke-chip--live' : ''}`}>
            {project.status === 'live' && <span className="punkt" style={{ width: 5, height: 5, boxShadow: 'none' }} />}
            {statusText[project.status]}
          </span>
          {project.ai && <span className="marke-chip">KI</span>}
        </div>
      </div>

      <div className="pkarte__inhalt">
        <div className="pkarte__kopf">
          <span className="pkarte__titel">{project.title}</span>
          <span className="pkarte__jahr">{project.year}</span>
        </div>
        <p className="pkarte__unter">{project.subtitle}</p>
        <p className="pkarte__text">{project.summary}</p>
        <div className="pkarte__fuss">
          <div className="stack">
            {project.stack.slice(0, 4).map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <span className="pkarte__mehr">
            Details <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </button>
  );
}
