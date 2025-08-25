import type { Metadata } from 'next';
import './globals.css';

const siteUrl = 'https://example.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Teclados mecánicos gamer en Chile — Catálogo', template: '%s — Teclados gamer Chile' },
  description: 'Compra teclados mecánicos gamer (AG61, TK68, TK61) en Chile. Catálogo con filtros, galería con zoom, enlaces internos y botón para comprar en MercadoLibre.',
  keywords: ['teclados mecanicos gamer','teclado mecanico chile','AG61','TK68','TK61','RGB','MercadoLibre'],
  alternates: { canonical: siteUrl },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'Teclados mecánicos gamer en Chile — Catálogo',
    description: 'AG61, TK68, TK61 con filtros, galería y compra vía MercadoLibre.',
    url: siteUrl,
    siteName: 'SaintGeek Keyboards',
    images: [{ url: 'https://hyperpc.ru/cache/hp_part_img/hyperpc-keyboard-tkl-color-black-and-purple-conf-1200-fit-389x219.jpg', width: 1200, height: 675 }],
    type: 'website', locale: 'es_CL',
  },
  twitter: {
    card: 'summary_large_image', title: 'Teclados mecánicos gamer en Chile — Catálogo',
    description: 'Foco en SEO para Chile: filtros por modelo, enlaces internos y compra en MercadoLibre.',
    images: ['https://hyperpc.ru/cache/hp_part_img/hyperpc-keyboard-tkl-color-black-and-purple-conf-1200-fit-389x219.jpg']
  },
  themeColor: '#0b0b0b',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
