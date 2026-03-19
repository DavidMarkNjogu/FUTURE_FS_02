import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'Leadflow SaaS',
  description: 'Enterprise Pipeline and Lead Configuration Matrix.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-slate-950 text-slate-100">
        {children}
        <Toaster 
          position="top-right" 
          toastOptions={{
            style: {
              background: '#020617',
              color: '#f8fafc',
              border: '1px solid rgba(30, 41, 59, 0.6)',
              fontSize: '12px',
              fontFamily: 'inherit',
              fontWeight: 300,
            },
          }}
        />
      </body>
    </html>
  );
}
