import React from 'react';
import type { Metadata, Viewport } from 'next';
import { TranslationProvider } from './TranslationProvider';
import '../styles/tailwind.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Portal — Nonprofit Command Center',
  description: 'Portal gives nonprofit teams a single glass cockpit to track donor pipelines, volunteer hours, and grant deadlines — board reports in under 90 seconds.',
  icons: {
    icon: [
      { url: '/assets/images/app_logo.png', type: 'image/x-icon' }
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <TranslationProvider>
          {children}
        </TranslationProvider>
      </body>
    </html>
  );
}