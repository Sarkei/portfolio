import type { ReactNode } from 'react';

/** Kopf einer Unterseite: Kapitelnummer, Titel, Einleitung. */
export function PageHeader({
  nr,
  label,
  title,
  intro,
  children,
}: {
  nr?: string;
  label: string;
  title: string;
  intro: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="seite__kopf" style={{ flexDirection: 'column', gap: 'var(--raum-3)' }}>
      <div className="kapitel__kopf">
        {nr && <span className="kapitel__nr">{nr}</span>}
        <span className="rolle">{label}</span>
      </div>
      <h1 className="display" style={{ fontSize: 'clamp(2.1rem, 5vw, 3.1rem)', maxWidth: '24ch' }}>
        {title}
      </h1>
      <div className="prosa reveal" style={{ fontSize: 'var(--text-m)' }}>
        {intro}
      </div>
      {children}
    </header>
  );
}
