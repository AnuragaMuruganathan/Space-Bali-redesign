import localFont from 'next/font/local';
import './globals.css';

const mackinac = localFont({
  src: '../assets/fonts/MackinacPro-Book.woff2',
  variable: '--font-mackinac',
  weight: '400',
  style: 'normal',
  display: 'swap',
});

export const metadata = {
  title: 'The Space Bali | Yoga, Coworking & Community in Bingin',
  description: 'Daily yoga, coworking, cafe and 200-hour Vinyasa Yoga Teacher Training in Bingin, Bali.',
  metadataBase: new URL('https://thespacebali.org'),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'The Space Bali',
    description: 'A place to practice, work and connect in Bingin, Bali.',
    siteName: 'The Space Bali',
    url: '/',
    images: [{ url: '/social/og-space.jpg', width: 1200, height: 630, alt: 'The Space Bali yoga teacher training' }],
  },
  icons: { icon: '/icons/icon.png', apple: '/icons/apple-touch-icon.png' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1a202c',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={mackinac.variable}>
      <body>{children}</body>
    </html>
  );
}
