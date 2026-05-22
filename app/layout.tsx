import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SCT Scroll To Top',
  description: 'A polished Shopify app website with install, privacy, and support information.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
