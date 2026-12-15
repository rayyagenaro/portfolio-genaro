import type { Metadata } from 'next';
import { Bricolage_Grotesque, Geist, Geist_Mono } from 'next/font/google';
import { profile, siteUrl } from '@/src/data/profile';
import './globals.css';

const geist = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
const bricolage = Bricolage_Grotesque({ variable: '--font-bricolage', subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.fullName} — ${profile.positioningTagline}`,
  description: profile.shortIntro,
  openGraph: { title: profile.fullName, description: profile.shortIntro, type: 'website' },
  twitter: { card: 'summary', title: profile.fullName, description: profile.shortIntro },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geist.variable} ${geistMono.variable} ${bricolage.variable}`}>{children}</body></html>;
}
