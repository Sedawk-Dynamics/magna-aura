import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import Script from 'next/script'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { MotionProvider } from '@/components/site/motion-provider'
import { WhatsAppFloat } from '@/components/site/whatsapp-float'
import { SITE } from '@/lib/site-data'
import { jsonLd, siteStructuredData } from '@/lib/seo'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

/** Google tag (Tag Manager container) used for Google Analytics. */
const GTM_ID = 'GTM-5XPFGTVS'

const DEFAULT_TITLE = `ISO & Management Consultants in Jeddah, KSA | ${SITE.shortName}`
const DEFAULT_DESCRIPTION =
  'Jeddah-based consultancy for ISO 9001, 14001, 45001 & 22000, HSE, project & engineering advisory and asset reliability across Saudi Arabia.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE.shortName}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    'ISO consultancy Saudi Arabia',
    'ISO consultants Jeddah',
    'ISO 9001 consultant Jeddah',
    'ISO 14001 consultant Saudi Arabia',
    'ISO 45001 consultant Saudi Arabia',
    'ISO 22000 food safety consultant',
    'FSSC 22000 consultant',
    'integrated management systems',
    'HSE consultancy Saudi Arabia',
    'process safety consultant',
    'asset management consultancy',
    'rotating equipment reliability',
    'project management consultancy Saudi Arabia',
    'engineering advisory Jeddah',
    'business excellence consultancy',
    'management consulting Jeddah',
    'Al-Noor Arabia',
  ],
  applicationName: SITE.shortName,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: 'business',
  alternates: { canonical: '/' },
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: 'website',
    locale: 'en_SA',
    siteName: SITE.name,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE.url,
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: {
    google: 'Tcsde71UDiifFB0Irb63AC5EwORmflgZwIJru8wmOUg',
  },
  icons: {
    icon: '/image.png',
    shortcut: '/image.png',
    apple: '/image.png',
  },
  other: {
    'geo.region': 'SA-02',
    'geo.placename': 'Jeddah',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0b2a5b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${manrope.variable} bg-background`}>
      <body className="antialiased">
        {process.env.NODE_ENV === 'production' && (
          <>
            <Script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} strategy="afterInteractive" />
            <Script id="google-tag" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
            </Script>
          </>
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteStructuredData())} />
        <MotionProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <WhatsAppFloat />
        </MotionProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
