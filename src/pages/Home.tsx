import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { projects } from '../data/projects';
import { person } from '../data/site';
import { ProjectCard } from '../components/ProjectCard';
import { gehe } from '../lib/route';

const live = projects.filter((p) => p.status === 'live');
const web = projects.filter((p) => p.category === 'web');
const featured = projects.filter((p) => p.shots?.desktop).slice(0, 3);

const arbeitsweise = [
  {
    nr: '01',
    titel: 'Daten zuerst',
    text: 'Datenmodell und echte Datenquelle, bevor eine Seite entsteht. Wenn die Zahlen nicht stimmen, hilft keine Optik.',
  },
  {
    nr: '02',
    titel: 'Ein Fluss nach dem anderen',
    text: 'Anmelden, planen, eintragen, auswerten — jeder Weg wird fertig gebaut und geprüft, bevor der nächste beginnt.',
  },
  {
    nr: '03',
    titel: 'Im Betrieb beweisen',
    text: 'Docker, Backups, Monitoring, Tunnel. Eine App ist fertig, wenn sie nach vier Wochen noch ohne mich läuft.',
  },
];

export function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero__text">
          <p className="hero__kicker reveal">
            <span className="punkt" />
            {person.role} · {person.location}
          </p>
          <h1 className="display reveal">
            Anwendungen, die jeden Tag <em>wirklich</em> benutzt werden.
          </h1>
          <p className="hero__intro reveal">
            Ich bin Tim, im zweiten Ausbildungsjahr zum Fachinformatiker für Anwendungsentwicklung. In
            meiner Freizeit baue ich Anwendungen von der Datenbank bis zur Oberfläche — mit React,
            TypeScript und Node, betrieben auf eigener Infrastruktur. Was hier steht, läuft nicht als
            Demo, sondern täglich im Einsatz.
          </p>
          <div className="hero__cta reveal">
            <button className="btn btn--primar" onClick={() => gehe({ name: 'projekte' })}>
              Projekte ansehen <ArrowRight size={16} />
            </button>
            <button className="btn btn--zweit" onClick={() => gehe({ name: 'kontakt' })}>
              <Mail size={16} /> Kontakt
            </button>
          </div>
        </div>

        <figure className="hero__bild reveal" style={{ margin: 0 }}>
          <img
            className="hero__portrait"
            src="/portrait-720.webp"
            srcSet="/portrait-360.webp 360w, /portrait-720.webp 720w"
            sizes="(max-width: 760px) 88vw, 380px"
            alt="Tim Nagraszus"
            width={340}
            height={425}
            fetchPriority="high"
            decoding="async"
          />
          <figcaption className="hero__bildunterschrift">
            <span>Haidholzen, Oberbayern</span>
            <span>{person.updated}</span>
          </figcaption>
        </figure>
      </section>

      <dl className="zahlen reveal">
        {[
          { wert: String(projects.length), label: 'eigene Projekte' },
          { wert: String(live.length), label: 'im Dauerbetrieb' },
          { wert: String(web.length), label: 'Web-Anwendungen' },
          { wert: '2.', label: 'Ausbildungsjahr' },
        ].map((z) => (
          <div key={z.label}>
            <dd className="zahl__wert" style={{ margin: 0 }}>
              {z.wert}
            </dd>
            <dt className="zahl__label">{z.label}</dt>
          </div>
        ))}
      </dl>

      <section className="abschnitt" style={{ borderTop: 0, paddingTop: 'var(--raum-6)' }}>
        <div className="kapitel reveal">
          <div className="kapitel__kopf">
            <span className="kapitel__nr">01</span>
            <h2>Ausgewählte Projekte</h2>
          </div>
          <p className="kapitel__text">
            Drei Anwendungen, die täglich laufen — mit Bildschirmfotos aus Desktop- und Mobilansicht.
          </p>
        </div>

        <div className="praster">
          {featured.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={() => gehe({ name: 'projekt', id: p.id })} />
          ))}
        </div>

        <div style={{ marginTop: 'var(--raum-5)' }}>
          <button className="btn btn--zweit" onClick={() => gehe({ name: 'projekte' })}>
            Alle {projects.length} Projekte <ArrowUpRight size={16} />
          </button>
        </div>
      </section>

      <section className="abschnitt">
        <div className="kapitel reveal">
          <div className="kapitel__kopf">
            <span className="kapitel__nr">02</span>
            <h2>Wie ich arbeite</h2>
          </div>
          <p className="kapitel__text">
            Drei Grundsätze, die bei jedem Projekt gleich bleiben — egal ob Wohnzimmer-App oder
            Werkzeug für den Alltag.
          </p>
        </div>

        <div className="praster">
          {arbeitsweise.map((a) => (
            <article key={a.nr} className="karte reveal" style={{ padding: 'var(--raum-5)' }}>
              <span className="rolle">{a.nr}</span>
              <h3 className="display" style={{ fontSize: 'var(--text-l)', marginTop: 'var(--raum-2)' }}>
                {a.titel}
              </h3>
              <p className="leise" style={{ fontSize: 'var(--text-s)', marginTop: 'var(--raum-2)', lineHeight: 1.6 }}>
                {a.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="abschnitt">
        <div
          className="karte reveal"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--raum-4)',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: 'var(--raum-5)',
          }}
        >
          <div style={{ maxWidth: '34rem' }}>
            <h2 className="display" style={{ fontSize: 'clamp(1.4rem, 3vw, 1.9rem)' }}>
              Etwas zu bauen?
            </h2>
            <p className="leise" style={{ fontSize: 'var(--text-s)', marginTop: 'var(--raum-2)' }}>
              Ich übernehme kleine Web-Anwendungen, Automatisierungen und die Instandhaltung von
              Servern — von der Idee bis zum Betrieb.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--raum-3)', flexWrap: 'wrap' }}>
            <a className="btn btn--primar" href={`mailto:${person.email}`}>
              <Mail size={16} /> Schreiben
            </a>
            <button className="btn btn--zweit" onClick={() => gehe({ name: 'lebenslauf' })}>
              Lebenslauf
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
