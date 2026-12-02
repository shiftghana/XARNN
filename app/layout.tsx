import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'XARNN® — Built Different',
  description: 'Modern wardrobe essentials and statement pieces by XARNN.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
