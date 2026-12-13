import { useThema } from '../lib/ui';

/**
 * Stempel für die Projektbilder. Die Dateinamen bleiben gleich, wenn ein Bild
 * neu aufgenommen wird; ohne Stempel zeigt die Cloudflare-Kante bis zu eine
 * Stunde das alte. Beim Neuaufnehmen der Bilder hochzählen.
 */
const BILDSTAND = '20261213b';

/**
 * Bildschirmfoto, das dem Design der Seite folgt.
 *
 * Jedes Projekt liegt in hell und dunkel vor; gezeigt wird die Fassung, die zum
 * gewählten Design passt. Nur ein <img> im Markup — so lädt auch nur ein Bild.
 * Fehlt die dunkle Fassung (Spiele, Bot), bleibt es beim einzigen Bild.
 */
export function ProjektBild({
  hell,
  dunkel,
  alt,
  eile = false,
}: {
  hell: string;
  dunkel?: string;
  alt: string;
  eile?: boolean;
}) {
  const thema = useThema();
  const quelle = thema === 'dark' && dunkel ? dunkel : hell;

  return (
    <img
      src={`${quelle}?v=${BILDSTAND}`}
      alt={alt}
      loading={eile ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
