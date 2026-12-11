import { ArrowUpRight, Clock, Github, Globe, Mail, MapPin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { person } from '../data/site';
import { gehe } from '../lib/route';

const kanaele = [
  {
    icon: Mail,
    label: 'E-Mail',
    wert: person.email,
    href: `mailto:${person.email}`,
    note: 'Der sicherste Weg — ich antworte in der Regel am selben Tag.',
    extern: false,
  },
  {
    icon: Github,
    label: 'GitHub',
    wert: person.githubHandle,
    href: person.github,
    note: 'Quellcode zu allen Projekten, öffentlich einsehbar.',
    extern: true,
  },
  {
    icon: Globe,
    label: 'Demo-Zugänge',
    wert: 'Projekte direkt ausprobieren',
    href: '#/projekte',
    note: 'Die meisten Anwendungen öffnen sich mit einem fertigen Beispielkonto, ohne Registrierung.',
    extern: false,
  },
];

export function Kontakt() {
  return (
    <div className="seite">
      <PageHeader
        nr="06"
        label="Kontakt"
        title="Schreib mir"
        intro="Frage zu einem Projekt, Feedback zum Code oder Interesse an jemandem, der schon eigene Anwendungen betreibt — alles willkommen."
      />

      <div className="praster">
        {kanaele.map((k) => {
          const inhalt = (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <k.icon size={18} strokeWidth={1.7} style={{ color: 'var(--akzent-tinte)' }} />
                <ArrowUpRight size={15} style={{ color: 'var(--tinte-3)' }} />
              </div>
              <p className="rolle" style={{ marginTop: 'var(--raum-4)' }}>
                {k.label}
              </p>
              <p style={{ marginTop: 4, fontSize: 'var(--text-m)', wordBreak: 'break-word' }}>{k.wert}</p>
              <p style={{ marginTop: 'var(--raum-2)', fontSize: 'var(--text-s)', color: 'var(--tinte-2)', lineHeight: 1.55 }}>
                {k.note}
              </p>
            </>
          );
          const stil = {
            padding: 'var(--raum-4)',
            display: 'block',
            textDecoration: 'none',
            color: 'inherit',
            border: '1px solid var(--linie)',
            borderRadius: 'var(--radius-l)',
            background: 'var(--flaeche)',
          } as const;

          return k.extern ? (
            <a key={k.label} className="reveal" href={k.href} target="_blank" rel="noreferrer" style={stil}>
              {inhalt}
            </a>
          ) : (
            <a key={k.label} className="reveal" href={k.href} style={stil}>
              {inhalt}
            </a>
          );
        })}
      </div>

      <div className="detail__raster">
        <div className="reveal">
          <h2 className="display" style={{ fontSize: 'var(--text-l)' }}>
            Was ich gerade suche
          </h2>
          <p className="prosa" style={{ marginTop: 'var(--raum-3)' }}>
            Ich bin mitten in der Ausbildung — fremde Projekte sind zeitlich begrenzt, dafür ist der
            Austausch umso interessanter: Web-Anwendungen, KI-Integration, saubere Datenmodelle. Auch
            ein kritischer Blick auf meinen Code ist ausdrücklich willkommen.
          </p>
        </div>

        <dl className="steckbrief reveal">
          <div>
            <dt>
              <Clock size={12} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />
              Antwortzeit
            </dt>
            <dd>meist am selben Tag, spätestens am nächsten</dd>
          </div>
          <div>
            <dt>
              <MapPin size={12} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />
              Standort
            </dt>
            <dd>{person.location} — remote kein Problem</dd>
          </div>
          <div>
            <dt>
              <Github size={12} style={{ display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />
              Vorher ansehen
            </dt>
            <dd>
              <button
                className="fuss__links"
                onClick={() => gehe({ name: 'projekte' })}
                style={{ border: 0, background: 'none', padding: 0, color: 'var(--akzent-tinte)', cursor: 'pointer', font: 'inherit' }}
              >
                Projekte mit Demo-Zugang
              </button>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
