import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Coy | Find out if your crush likes you back',
  description: 'Double-blind, zero-knowledge relationship discovery for people who care about privacy.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F6F4FA] text-[#15121D] flex flex-col font-primary">
        {children}
      </body>
    </html>
  );
}
