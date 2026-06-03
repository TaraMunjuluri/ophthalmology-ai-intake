import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'IntakeAI — AI-Native Ophthalmology Platform',
  description:
    'AI-powered patient interviews that automatically generate Chief Complaint and History of Present Illness notes ready for EMR workflows.',
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 antialiased">
        {children}
      </body>
    </html>
  );
}
