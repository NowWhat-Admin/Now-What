import { Figtree } from 'next/font/google';
import './globals.css';

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-figtree',
  display: 'swap',
});

export const metadata = {
  title: 'Now What? – Your next step starts here.',
  description:
    'Now What? helps university leavers turn a degree into a first job, with a clear plan and progress tracked every step of the way.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={figtree.variable}>
      <body>{children}</body>
    </html>
  );
}
