import './globals.css';

export const metadata = {
  title: 'Pettagama.lk — Premium Arts & Crafts Materials in Sri Lanka',
  description: 'Discover premium quality raw materials for all your arts and crafts. Beads, Threads, Butterfly Embellishments, Charms & more. Island-wide delivery across Sri Lanka.',
  keywords: 'pettagama, arts crafts sri lanka, beads, threads, butterfly embellishments, jewelry making, craft materials, colombo',
  openGraph: {
    title: 'Pettagama.lk',
    description: 'Premium Raw Materials for Arts & Crafts — Sri Lanka',
    url: 'https://pettagama.lk',
    siteName: 'Pettagama.lk',
    locale: 'en_LK',
    type: 'website',
    images: [{ url: '/images/social-share.jpg', width: 1376, height: 768, alt: 'Pettagama.lk' }],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0F172A',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap" rel="stylesheet"/>
        <style>{`
          :root {
            --font-playfair: 'Playfair Display', Georgia, serif;
            --font-dm-sans: 'DM Sans', system-ui, sans-serif;
          }
          body { font-family: var(--font-dm-sans); }
          h1,h2,h3 { font-family: var(--font-playfair); }
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
