import { useEffect, useState } from 'react';
import {
  FileText,
  FolderKanban,
  Home as HomeIcon,
  Mail,
  Moon,
  Scale,
  Sun,
  User,
  Wrench,
} from 'lucide-react';
import { About } from './pages/About';
import { Home } from './pages/Home';
import { Kontakt } from './pages/Kontakt';
import { Datenschutz, Impressum } from './pages/Legal';
import { Lebenslauf } from './pages/Lebenslauf';
import { ProjectDetail } from './pages/ProjectDetail';
import { Projects } from './pages/Projects';
import { Skills } from './pages/Skills';
import { person } from './data/site';
import { version } from '../package.json';
import { gehe, parseRoute, reiterFuer, routeHref, zurueck, type Route } from './lib/route';
import { ThemaKontext, useReveal, useTheme } from './lib/ui';

type Ziel = { route: Route; label: string; nr: string; icon: typeof HomeIcon };

const ziele: Ziel[] = [
  { route: { name: 'start' }, label: 'Start', nr: '01', icon: HomeIcon },
  { route: { name: 'projekte' }, label: 'Projekte', nr: '02', icon: FolderKanban },
  { route: { name: 'ueber' }, label: 'Über mich', nr: '03', icon: User },
  { route: { name: 'skills' }, label: 'Skills', nr: '04', icon: Wrench },
  { route: { name: 'lebenslauf' }, label: 'Lebenslauf', nr: '05', icon: FileText },
  { route: { name: 'kontakt' }, label: 'Kontakt', nr: '06', icon: Mail },
];

const tabZiele = ziele.filter((z) => z.route.name !== 'lebenslauf');

export default function App() {
  const { theme, toggle } = useTheme();
  const [route, setRoute] = useState<Route>(() => parseRoute());
  const aktiv = reiterFuer(route);

  useReveal(routeHref(route));

  useEffect(() => {
    const onHash = () => {
      setRoute(parseRoute());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const titel =
      route.name === 'start'
        ? `${person.name} — Anwendungsentwicklung`
        : `${ziele.find((z) => z.route.name === aktiv)?.label ?? 'Projekte'} — ${person.name}`;
    document.title = titel;
  }, [route, aktiv]);

  const wechsle = (ziel: Ziel) => gehe(ziel.route);

  return (
    <ThemaKontext.Provider value={theme}>
      <div className="app">
        <aside className="sidebar">
          <div className="bahn">
            <button className="bahn__person" onClick={() => gehe({ name: 'start' })}>
              <img className="bahn__bild" src="/portrait-96.webp" alt="Porträt von Tim Nagraszus" width={44} height={44} decoding="async" />
              <span>
                <span className="bahn__name">{person.name}</span>
                <span className="bahn__rolle">Anwendungsentwicklung</span>
              </span>
            </button>

            <nav className="bahn__nav" aria-label="Hauptnavigation">
              {ziele.map((z) => (
                <button
                  key={z.label}
                  className="bahn__link"
                  aria-current={aktiv === z.route.name ? 'page' : undefined}
                  onClick={() => wechsle(z)}
                >
                  <span className="bahn__nr">{z.nr}</span>
                  <z.icon size={16} strokeWidth={1.8} />
                  {z.label}
                </button>
              ))}
            </nav>

            <div className="bahn__fuss">
              <hr className="kante" />
              <p className="bahn__stand">
                <span className="punkt" />
                offen für Projekte
              </p>
              <div className="bahn__nav">
                <button className="bahn__link" onClick={toggle} aria-label={theme === 'dark' ? 'Helles Design' : 'Dunkles Design'}>
                  {theme === 'dark' ? <Sun size={16} strokeWidth={1.8} /> : <Moon size={16} strokeWidth={1.8} />}
                  {theme === 'dark' ? 'Helles Design' : 'Dunkles Design'}
                </button>
                <button className="bahn__link" onClick={() => gehe({ name: 'impressum' })}>
                  <Scale size={16} strokeWidth={1.8} />
                  Impressum
                </button>
              </div>
            </div>
          </div>
        </aside>

        <header className="kopf">
          <button
            className="kopf__marke"
            onClick={() => gehe({ name: 'start' })}
            style={{ border: 0, background: 'none', padding: 0, cursor: 'pointer', color: 'inherit' }}
          >
            <img className="bahn__bild" src="/portrait-96.webp" alt="" width={32} height={32} style={{ width: 32, height: 32 }} decoding="async" />
            <span className="marke__text">
              <span className="marke__name">{person.name}</span>
              <span className="marke__rolle">Anwendungsentwicklung</span>
            </span>
          </button>
          <div className="kopf__aktionen">
            <button className="btn btn--icon btn--leise" onClick={toggle} aria-label={theme === 'dark' ? 'Helles Design' : 'Dunkles Design'}>
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </header>

        <main className="inhalt">
          {route.name === 'start' && <Home />}
          {route.name === 'projekte' && <Projects />}
          {route.name === 'projekt' && <ProjectDetail id={route.id} />}
          {route.name === 'ueber' && <About />}
          {route.name === 'skills' && <Skills />}
          {route.name === 'lebenslauf' && <Lebenslauf onBack={() => zurueck('#/')} />}
          {route.name === 'kontakt' && <Kontakt />}
          {route.name === 'impressum' && <Impressum onBack={() => zurueck('#/')} />}
          {route.name === 'datenschutz' && <Datenschutz onBack={() => zurueck('#/')} />}

          <footer className="fuss">
            <div className="fuss__innen">
              <div>
                <p style={{ margin: 0 }}>© {new Date().getFullYear()} {person.name}</p>
                <p className="fuss__klein" style={{ marginTop: 4 }}>
                  React, TypeScript, eigenes Blech. Stand {person.updated} · Fassung {version}
                </p>
              </div>
              <div className="fuss__links">
                <button onClick={() => gehe({ name: 'kontakt' })}>Kontakt</button>
                <button onClick={() => gehe({ name: 'lebenslauf' })}>Lebenslauf</button>
                <a href="/lebenslauf.pdf" target="_blank" rel="noreferrer">
                  PDF
                </a>
                <a href={person.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <button onClick={() => gehe({ name: 'impressum' })}>Impressum</button>
                <button onClick={() => gehe({ name: 'datenschutz' })}>Datenschutz</button>
              </div>
            </div>
          </footer>
        </main>

        <nav className="tabbar" aria-label="Navigation">
          {tabZiele.map((z) => (
            <button
              key={z.label}
              className="tab"
              aria-current={aktiv === z.route.name ? 'page' : undefined}
              onClick={() => wechsle(z)}
            >
              <z.icon size={21} strokeWidth={1.9} />
              {z.label}
            </button>
          ))}
        </nav>
      </div>
    </ThemaKontext.Provider>
  );
}
