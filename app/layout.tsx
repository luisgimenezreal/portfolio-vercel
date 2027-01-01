import type { Metadata, Viewport } from 'next';
import { Onest } from 'next/font/google';
import './globals.css';

const onest = Onest({ subsets: ['latin'], variable: '--font-onest' });

const title = 'Luis Giménez Real | Revenue y automatización en hoteles';
const description =
  'Economista y analista de datos en Mallorca. Automatizo el trabajo de revenue en hoteles.';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.luisgimenezreal.com'),
  title,
  description,
  openGraph: { title, description, url: '/', locale: 'es_ES', type: 'website' },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={onest.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
