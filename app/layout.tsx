import type { Metadata } from 'next';
import './globals.css';
import Sidebar from '@/components/Sidebar';

export const metadata: Metadata = {
  title: 'TraceData AI - Training Data Pipeline',
  description: 'Manage lifecycle of GenAI training data generation',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          <Sidebar />
          <main style={{
            flex: 1,
            marginLeft: '260px',
            padding: '2rem',
            maxWidth: '1200px',
            width: '100%'
          }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

