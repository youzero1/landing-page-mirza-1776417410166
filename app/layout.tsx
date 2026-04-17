import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nexus — Build Faster, Ship Smarter',
  description: 'The all-in-one platform for modern development teams. Streamline your workflow, collaborate in real-time, and ship products your users love.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
