import type { Metadata } from 'next';
import { Bebas_Neue, Montserrat, DM_Serif_Display } from 'next/font/google';
import './globals.css';

const bebas = Bebas_Neue({ 
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bebas',
});

const montserrat = Montserrat({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-montserrat',
});

const dmSerif = DM_Serif_Display({ 
  subsets: ['latin'],
  weight: '400',
  variable: '--font-dm-serif',
});

export const metadata: Metadata = {
  title: 'Remodelaciones Evan Sierra | Premium Marble Finishes & Elegant Renovations',
  description: 'Transformamos espacios en obras de arte. Remodelaciones premium con acabados tipo mármol y estética elegante. Diseño, ejecución y supervisión profesional.',
  keywords: 'remodelaciones, mármol, acabados premium, diseño interior, renovation, Evan Sierra',
  openGraph: {
    title: 'Remodelaciones Evan Sierra | Premium Marble Finishes',
    description: 'Transformamos espacios en obras de arte con acabados tipo mármol',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${bebas.variable} ${montserrat.variable} ${dmSerif.variable}`}>
      <body className="font-sans marble-pattern">
        {children}
      </body>
    </html>
  );
}
