import { ArrowRight, Database, GitBranch, Sparkles } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { person, werdegang } from '../data/site';
import { gehe } from '../lib/route';

const steckbrief = [
  { label: 'Ausbildung', value: 'Fachinformatiker für Anwendungsentwicklung' },
  { label: 'Im Betrieb seit', value: 'September 2025' },
  { label: 'Ausbildungsbetrieb', value: 'Agenda Software' },
  { label: 'Davor', value: 'Studium Informatik, TH Rosenheim' },
  {
    label: 'Schwerpunkt',
    value: 'Full-Stack-Anwendungen, KI-Anbindung, Deployment und eigener Serverbetrieb',
  },
  { label: 'Standort', value: person.location },
];

const grundsaetze = [
  {
    icon: Database,
    titel: 'Der Unterbau entscheidet',
    text: 'Bevor ich eine Oberfläche baue, steht das Datenmodell. Wer Tabellen, Rechte und Zustände sauber hat, merkt beim Erweitern später kaum etwas davon.',
  },
  {
    icon: GitBranch,
    titel: 'Verstehbar für andere',
    text: 'Code, den nur ich lesen kann, ist ein Risiko. Ich schreibe kurze Commits und eine README, die den Betrieb erklärt — damit jemand übernehmen kann, ohne mich fragen zu müssen.',
  },
  {
    icon: Sparkles,
    titel: 'KI mit Kontrolle',
    text: 'Sprachmodelle sind für mich ein Werkzeug wie ein Compiler: nützlich, aber nicht blind vertraut. Was zurückkommt, wird gegen ein festes Format geprüft, bevor es gespeichert wird.',
  },
];

export function About() {
  return (
    <div className="seite">
      <PageHeader
        nr="03"
        label="Über mich"
        title="Ich baue am liebsten Dinge, die jemand wirklich braucht"
        intro="Anwendungsentwicklung ist für mich kein Selbstzweck. Der Moment, in dem jemand ein Werkzeug von mir benutzt und es dadurch einfacher hat — dafür baue ich."
      />

      <div className="detail__raster">
        <div
          className="reveal"
          style={{ display: 'flex', flexDirection: 'column', gap: 'var(--raum-4)', maxWidth: '44rem' }}
        >
          <p className="prosa">
            Vor meiner Ausbildung habe ich Informatik an der TH Rosenheim studiert — und dabei
            gemerkt, dass mich weniger die Theorie packt als der Moment, in dem etwas fertig ist und
            läuft. Seit September 2025 bin ich deshalb in der Ausbildung zum Fachinformatiker für
            Anwendungsentwicklung bei Agenda Software.
          </p>
          <p className="prosa">
            Meine eigenen Projekte entstehen aus dem Alltag: eine Essensplanung, weil die
            Wocheneinkäufe ständig im Kopf entschieden wurden; eine Darts-Auswertung, weil ein Zettel
            dafür nicht reicht; eine Fahrgemeinschafts-App, weil Absprachen im Chat verloren gehen.
            Aus jedem dieser kleinen Probleme wurde eine Anwendung mit Datenbank, Anmeldung und
            eigenem Server.
          </p>
          <p className="prosa">
            Dabei interessiert mich vor allem das Drumherum, das in Tutorials selten vorkommt: Wie
            kommen Änderungen in die Datenbank, ohne dass etwas kaputtgeht? Wer darf was sehen? Was
            passiert nachts um drei, wenn ein Container neu startet? Diese Fragen entscheiden über
            den Unterschied zwischen einer Demo und etwas, das täglich benutzt wird.
          </p>
          <p className="prosa">
            Ich stehe damit am Anfang und nutze jede Gelegenheit, ein Stück weiterzukommen: ein neues
            Muster ausprobieren, einen Fehler bis zur Ursache verfolgen, eine Entscheidung im
            Nachhinein hinterfragen. Was ich lerne, landet direkt im nächsten Projekt.
          </p>
          <blockquote
            className="display"
            style={{
              margin: 0,
              marginTop: 'var(--raum-2)',
              paddingLeft: 'var(--raum-4)',
              borderLeft: '2px solid var(--akzent)',
              fontSize: 'var(--text-l)',
              lineHeight: 1.4,
              color: 'var(--tinte)',
            }}
          >
            Am meisten reizt mich die Aufgabe, bei der am Anfang nur ein Satz steht — und am Ende
            eine Anwendung, die jemand freiwillig jeden Tag öffnet.
          </blockquote>
        </div>

        <aside className="reveal">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--raum-3)', marginBottom: 'var(--raum-4)' }}>
            <img
              src="/portrait-128.webp"
              alt="Tim Nagraszus"
              width={64}
              height={64}
              style={{ width: 64, height: 64, borderRadius: 999, objectFit: 'cover', border: '1px solid var(--linie)' }}
            />
            <div>
              <p className="display" style={{ fontSize: 'var(--text-m)' }}>
                {person.name}
              </p>
              <p className="rolle" style={{ marginTop: 2 }}>
                {person.location}
              </p>
            </div>
          </div>

          <dl className="steckbrief">
            {steckbrief.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          <button className="btn btn--zweit" style={{ marginTop: 'var(--raum-4)' }} onClick={() => gehe({ name: 'lebenslauf' })}>
            Zum Lebenslauf <ArrowRight size={15} />
          </button>
        </aside>
      </div>

      <section className="abschnitt">
        <div className="kapitel reveal">
          <div className="kapitel__kopf">
            <span className="kapitel__nr">01</span>
            <h2>Was mir wichtig ist</h2>
          </div>
          <p className="kapitel__text">
            Drei Sätze dazu, wie ich an ein Projekt herangehe — unabhängig davon, wie groß es ist.
          </p>
        </div>

        <div className="praster">
          {grundsaetze.map((g, i) => (
            <article key={g.titel} className="reveal" style={{ borderTop: '1px solid var(--linie)', paddingTop: 'var(--raum-4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <g.icon size={18} strokeWidth={1.7} style={{ color: 'var(--akzent-tinte)' }} />
                <span className="rolle">0{i + 1}</span>
              </div>
              <h3 className="display" style={{ fontSize: 'var(--text-l)', marginTop: 'var(--raum-3)' }}>
                {g.titel}
              </h3>
              <p style={{ marginTop: 'var(--raum-2)', fontSize: 'var(--text-s)', color: 'var(--tinte-2)', lineHeight: 1.6 }}>
                {g.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="abschnitt">
        <div className="kapitel reveal">
          <div className="kapitel__kopf">
            <span className="kapitel__nr">02</span>
            <h2>Mein Weg hierher</h2>
          </div>
        </div>

        <ol className="zeitlinie reveal">
          {werdegang.map((a) => (
            <li key={a.titel}>
              <p className="zeitlinie__zeit">{a.zeitraum}</p>
              <p className="zeitlinie__titel">{a.titel}</p>
              <p className="zeitlinie__ort">{a.ort}</p>
              <ul>
                {a.punkte.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
