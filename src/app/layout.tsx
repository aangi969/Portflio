import type { Metadata } from 'next';
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import KeyboardNav from '@/components/KeyboardNav';
import RevealManager from '@/components/RevealManager';
import StudioFooter from '@/components/StudioFooter';
import StudioNavbar from '@/components/StudioNavbar';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal'],
  variable: '--font-serif',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Aangi Shah — Product Designer',
  description:
    'Portfolio of Aangi Shah, a Product Designer building software interfaces, design systems, and brand identities.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <KeyboardNav />
        <RevealManager />
        <StudioNavbar />
        <main>{children}</main>
        <StudioFooter />
      </body>
    </html>
  );
}
