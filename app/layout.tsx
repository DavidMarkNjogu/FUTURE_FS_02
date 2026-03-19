import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Leadflow Engagement Platform',
  description: 'Enterprise-grade CRM Engagement Engine',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased bg-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}
