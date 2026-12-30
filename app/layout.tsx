import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, Newsreader } from 'next/font/google';
import './globals.css';

const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument' });
const newsreader = Newsreader({ subsets: ['latin'], axes: ['opsz'], variable: '--font-newsreader' });

const title = 'Luis Giménez Real | Revenue y automatización en hoteles';
const description =
  'Economista y analista de datos en Mallorca. Automatizo el trabajo de revenue en hoteles.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.luisgimenezreal.com'),
  title,
  description,
  openGraph: { title, description, url: '/', locale: 'es_ES', type: 'website' },
};

export const viewport: Viewport = { themeColor: '#260c17' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`dark ${instrument.variable} ${newsreader.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
