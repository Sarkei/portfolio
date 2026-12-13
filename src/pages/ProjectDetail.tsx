import { ArrowLeft, ArrowRight, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects';
import { Cover } from '../components/Cover';
import { ProjektBild } from '../components/ProjektBild';
import { gehe, zurueck } from '../lib/route';

const statusText = { live: 'läuft live', intern: 'intern betrieben', archiv: 'Archiv' } as const;
const artText = { web: 'Web-Anwendung', game: 'Spiel', bot: 'Automatisierung' } as const;

export function ProjectDetail({ id }: { id: string }) {
  const index = projects.findIndex((p) => p.id === id);
  const projekt = projects[index];

  if (!projekt) {
    return (
      <div className="seite">
        <button className="zurueck" onClick={() => zurueck('#/projekte')}>
          <ArrowLeft size={15} /> Projekte
        </button>
        <div className="leer">
          <h1 className="leer__titel">Dieses Projekt gibt es nicht</h1>
          <p className="leise">
            Vielleicht ist der Link veraltet. Die Übersicht zeigt alle {projects.length} Projekte.
          </p>
          <button className="btn btn--primar" onClick={() => gehe({ name: 'projekte' })}>
            Zur Übersicht
          </button>
        </div>
      </div>
    );
  }

  const vorher = index > 0 ? projects[index - 1] : projects[projects.length - 1];
  const nachher = index < projects.length - 1 ? projects[index + 1] : projects[0];

  return (
    <article className="detail">
      <button className="zurueck" onClick={() => zurueck('#/projekte')}>
        <ArrowLeft size={15} /> Alle Projekte
      </button>

      <header className="detail__kopf">
        <p className="rolle reveal">
          {artText[projekt.category]} · {projekt.year}
        </p>
        <h1 className="display reveal">{projekt.title}</h1>
        <p className="detail__unter reveal">{projekt.subtitle}</p>
        <div className="detail__meta reveal">
          <span>
            Stand: <b>{statusText[projekt.status]}</b>
          </span>
          <span>
            Stack: <b>{projekt.stack.slice(0, 3).join(', ')}</b>
          </span>
          {projekt.ai && (
            <span>
              KI: <b>im Produkt</b>
            </span>
          )}
        </div>
      </header>

      <div className="galerie reveal">
        <figure className="schuss" style={{ margin: 0 }}>
          {projekt.shots?.desktop ? (
            <ProjektBild
              hell={projekt.shots.desktop}
              dunkel={projekt.shots.desktopDunkel}
              alt={`${projekt.title}, Desktopansicht`}
              eile
            />
          ) : (
            <Cover project={projekt} />
          )}
        </figure>
        {projekt.shots?.mobile && (
          <figure className="schuss schuss--mobil" style={{ margin: 0 }}>
            <ProjektBild
              hell={projekt.shots.mobile}
              dunkel={projekt.shots.mobileDunkel}
              alt={`${projekt.title}, Mobilansicht`}
            />
          </figure>
        )}
      </div>

      <div className="detail__raster">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--raum-6)' }}>
          <section className="detail__block reveal">
            <h2>Das Problem</h2>
            <p className="prosa">{projekt.problem}</p>
          </section>

          <section className="detail__block reveal">
            <h2>Was drin ist</h2>
            <ul className="featureliste">
              {projekt.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>
        </div>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: 'var(--raum-5)' }}>
          <section className="detail__block reveal">
            <h2>In Zahlen</h2>
            <dl className="kennzahlen">
              {projekt.highlights.map((h) => (
                <div key={h.label}>
                  <dt>{h.label}</dt>
                  <dd>{h.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="detail__block reveal">
            <h2>Werkzeuge</h2>
            <div className="stack" style={{ gap: 6 }}>
              {projekt.stack.map((s) => (
                <span key={s} style={{ padding: '4px 8px' }}>
                  {s}
                </span>
              ))}
            </div>
          </section>

          <section className="detail__block reveal">
            <h2>Ansehen</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--raum-2)' }}>
              {projekt.demo && (
                <a className="btn btn--primar" href={projekt.demo} target="_blank" rel="noreferrer">
                  {projekt.demoArt === 'live' ? 'Anwendung öffnen' : 'Demo öffnen'} <ExternalLink size={15} />
                </a>
              )}
              {projekt.demo && (
                <p className="leise" style={{ fontSize: 'var(--text-s)' }}>
                  {projekt.demoArt === 'live'
                    ? 'Die öffentliche Anwendung — ohne Anmeldung, mit den laufenden Daten.'
                    : 'Öffnet sich mit einem Beispielkonto, ohne Anmeldung. Eingaben treffen nur die Demodaten.'}
                </p>
              )}
              {projekt.repo && (
                <a className="btn btn--zweit" href={projekt.repo} target="_blank" rel="noreferrer">
                  Quellcode <Github size={15} />
                </a>
              )}
              {!projekt.demo && !projekt.repo && (
                <p className="leise" style={{ fontSize: 'var(--text-s)' }}>
                  Läuft intern, ohne öffentlichen Zugang.
                </p>
              )}
            </div>
          </section>
        </aside>
      </div>

      <nav className="detail__nav" aria-label="Weitere Projekte">
        <button className="zurueck" onClick={() => gehe({ name: 'projekt', id: vorher.id })}>
          <ArrowLeft size={15} /> {vorher.title}
        </button>
        <button className="zurueck" onClick={() => gehe({ name: 'projekt', id: nachher.id })}>
          {nachher.title} <ArrowRight size={15} />
        </button>
      </nav>
    </article>
  );
}
