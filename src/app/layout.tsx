import type { Metadata, Viewport } from 'next';
import './globals.css';
import { GameProvider } from '@/context/GameContext';
import ServiceWorkerRegistrar from '@/components/ServiceWorkerRegistrar';

export const metadata: Metadata = {
  title: 'PingPong Counter — Score Tracker',
  description:
    'Professional ping pong score tracker with single & double mode, set tracking, serve indicator, and leaderboard. Built as a PWA.',
  keywords: ['ping pong', 'table tennis', 'score counter', 'skor pingpong', 'leaderboard'],
  authors: [{ name: 'PingPong Counter' }],
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'PingPong Counter',
  },
  icons: {
    icon: [
      { url: '/icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/icons/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#050b18',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <ServiceWorkerRegistrar />
        <GameProvider>
          {children}
        </GameProvider>
      </body>
    </html>
  );
}
