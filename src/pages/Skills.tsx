import { Boxes, Layers, Server, Sparkles, Terminal, Wrench } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { sprachen } from '../data/site';

type Gruppe = {
  icon: typeof Layers;
  titel: string;
  lead: string;
  eintraege: { name: string; note: string }[];
};

const gruppen: Gruppe[] = [
  {
    icon: Layers,
    titel: 'Frontend',
    lead: 'Oberflächen, die auf dem Handy genauso funktionieren wie am Rechner.',
    eintraege: [
      { name: 'React 19', note: 'Komponenten, Hooks, eigenes State-Handling — Grundlage fast aller Projekte' },
      { name: 'TypeScript', note: 'durchgehend typisiert, auch in Server-Code und API-Verträgen' },
      { name: 'Tailwind CSS', note: 'eigenes Design-System mit Farbtokens und Dark Mode' },
      { name: 'Vite', note: 'Build und Dev-Server, Code-Splitting' },
      { name: 'Blazor', note: 'aus der Ausbildung, Komponenten mit C#' },
      { name: 'PWA', note: 'installierbar, Offline-Cache, Push' },
    ],
  },
  {
    icon: Server,
    titel: 'Backend',
    lead: 'APIs, die Daten sauber halten und Fehler ehrlich melden.',
    eintraege: [
      { name: 'Node.js & Express', note: 'REST-Endpunkte, Middleware, Validierung' },
      { name: 'PostgreSQL', note: 'Schema-Design, Indizes, Migrationen, JSONB für flexible Felder' },
      { name: 'JWT & Sessions', note: 'Anmeldung mit Rollen, Rechteprüfung pro Route' },
      { name: 'SSE & WebSockets', note: 'Live-Aktualisierung ohne Polling' },
      { name: 'C# / .NET 8', note: 'aus Betrieb und Berufsschule, Web-APIs mit EF Core' },
      { name: 'Java 21 & Python', note: 'Grundlagen und kleinere Werkzeuge, Automatisierungsskripte' },
    ],
  },
  {
    icon: Terminal,
    titel: 'Betrieb & Deployment',
    lead: 'Was hier nicht läuft, existiert für mich nicht.',
    eintraege: [
      { name: 'Docker & Compose', note: 'ein Container pro Dienst, reproduzierbar per Compose-Datei' },
      { name: 'Linux', note: 'Serveradministration, systemd, Rechte, Logs' },
      { name: 'Cloudflare Tunnel', note: 'öffentliche Erreichbarkeit ohne offene Ports' },
      { name: 'Backups & Monitoring', note: 'nächtliche Sicherungen, Healthchecks, Watchdog' },
      { name: 'Git & GitHub Actions', note: 'Branches, saubere Commits, Automatisierung' },
      { name: 'nginx', note: 'Reverse Proxy, statische Auslieferung, Caching' },
    ],
  },
  {
    icon: Sparkles,
    titel: 'KI-Integration',
    lead: 'Modelle als Baustein — mit klaren Grenzen.',
    eintraege: [
      { name: 'DeepSeek, Mistral, Gemini', note: 'mehrere Provider, austauschbar über eine gemeinsame Schnittstelle' },
      { name: 'Prompt-Design', note: 'Systemprompts mit Formatvorgaben und Beispielen' },
      { name: 'Function Calling', note: 'Modell ruft definierte Werkzeuge auf statt frei zu antworten' },
      { name: 'Strukturierte Ausgaben', note: 'JSON-Schema, Validierung, Wiederholung bei Fehlern' },
      { name: 'Eigene KI-Features', note: 'Rezeptvorschläge, Trainings-Coach, Assistent im Kita-Planer' },
    ],
  },
  {
    icon: Boxes,
    titel: 'Sprachen & Grundlagen',
    lead: 'Was ich aus Ausbildung und Schule mitbringe.',
    eintraege: [
      { name: 'SQL', note: 'Abfragen, Joins, Auswertungen, Performance' },
      { name: 'Java', note: 'Objektorientierung, Collections, Unit-Tests' },
      { name: 'C#', note: 'Klassen, LINQ, ASP.NET-Grundlagen' },
      { name: 'Python', note: 'Skripte, Datenverarbeitung, Automatisierung' },
      { name: 'HTML & CSS', note: 'Semantik, Barrierefreiheit, responsive Layouts' },
      { name: 'Netzwerktechnik', note: 'IP, DNS, TLS, Reverse Proxy' },
    ],
  },
  {
    icon: Wrench,
    titel: 'Arbeitsweise',
    lead: 'Wie ich an ein Problem herangehe.',
    eintraege: [
      { name: 'Datenmodell zuerst', note: 'erst Schema und Rechte, dann die Oberfläche' },
      { name: 'Kleine Commits', note: 'eine Änderung, ein Gedanke, eine nachvollziehbare Nachricht' },
      { name: 'Tests vor dem Deploy', note: 'Build, Typprüfung und ein echter Klick-Durchlauf' },
      { name: 'Dokumentation im Repo', note: 'README mit Betrieb, Zugängen und Entscheidungen' },
      { name: 'Fehler selbst beheben', note: 'reproduzieren, Ursache eingrenzen, prüfen, dann berichten' },
    ],
  },
];

export function Skills() {
  return (
    <div className="seite">
      <PageHeader
        nr="04"
        label="Skills"
        title="Womit ich arbeite"
        intro="Keine Schlagwortsammlung: Jedes dieser Werkzeuge steckt in mindestens einem Projekt, das gerade läuft. Die Notizen sagen, wofür ich es einsetze."
      />

      <div className="zweispaltig">
        {gruppen.map((g) => (
          <section key={g.titel} className="skillgruppe reveal">
            <div className="skillgruppe__kopf">
              <g.icon size={17} strokeWidth={1.7} />
              <h2>{g.titel}</h2>
            </div>
            <p className="skillgruppe__lead">{g.lead}</p>
            <ul className="skillliste">
              {g.eintraege.map((e) => (
                <li key={e.name}>
                  <p className="skillliste__name">{e.name}</p>
                  <p className="skillliste__note">{e.note}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="abschnitt">
        <div className="kapitel reveal">
          <div className="kapitel__kopf">
            <span className="kapitel__nr">05</span>
            <h2>Sprachen</h2>
          </div>
        </div>
        <dl className="steckbrief reveal">
          {sprachen.map((s) => (
            <div key={s.name}>
              <dt>{s.name}</dt>
              <dd>{s.niveau}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
