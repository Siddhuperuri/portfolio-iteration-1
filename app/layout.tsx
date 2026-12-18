import type { Metadata, Viewport } from 'next'
import { Allerta_Stencil, Hanken_Grotesk, Outfit } from 'next/font/google'
import '@fontsource/monaspace-argon/400.css'
import '@fontsource/monaspace-argon/500.css'
import { SITE } from '@/content/site'
import { ScrollProgress } from '@/components/chrome/ScrollProgress'
import { SiteFooter } from '@/components/chrome/SiteFooter'
import { SiteHeader } from '@/components/chrome/SiteHeader'
import { SmoothScroll } from '@/components/chrome/SmoothScroll'
import './globals.css'

const display = Outfit({
  subsets: ['latin'],
  variable: '--f-display',
  display: 'swap',
})

const stencil = Allerta_Stencil({
  subsets: ['latin'],
  weight: '400',
  variable: '--f-stencil',
  display: 'swap',
})

const body = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--f-body',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.role}`,
    template: `%s — ${SITE.short}`,
  },
  description: SITE.description,
  keywords: ['UI/UX', 'Brand Identity', 'Web Design', 'Designer', 'Portfolio', 'Figma', 'Framer'],
  authors: [{ name: SITE.name }],
  alternates: { canonical: '/' },
  openGraph: {
    title: `${SITE.name} — ${SITE.role}`,
    description: 'UI/UX, branding and web design by Peruri Jai Sai Siddhartha.',
    type: 'website',
    url: SITE.url,
  },
  twitter: { card: 'summary' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F3EFE6' },
    { media: '(prefers-color-scheme: dark)', color: '#121110' },
  ],
  colorScheme: 'light dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${stencil.variable}`} suppressHydrationWarning>
      <head>
        {/* Sets the theme before first paint, so a dark-mode visitor never sees a light flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}`,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ScrollProgress />
        <SmoothScroll />
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  )
}
