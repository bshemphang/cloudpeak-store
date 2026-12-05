import './globals.css'
import { Newsreader, Inter, IBM_Plex_Mono } from 'next/font/google'
import { CartProvider } from '../context/CartContext'
import { AuthProvider as OriginalAuthProvider } from '../context/AuthContext'
import { SITE } from '../lib/site'
import StoreLayoutWrapper from '../components/StoreLayoutWrapper'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const newsreader = Newsreader({
  subsets: ['latin'],
  variable: '--font-newsreader',
  style: ['normal', 'italic'],
  // 500 is unused: every Newsreader use on the site is 400, 600, or 700.
  weight: ['400', '600', '700'],
})
const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-plex-mono',
  weight: ['400', '500', '600'],
})

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION

export const metadata = {
  metadataBase: new URL('https://cloudpeak.in'),
  title: 'Cloudpeak Shillong | Meghalaya, without the guesswork',
  description: 'Independent Meghalaya travel notes by x3npai, a local in Shillong. Street-checked Sunday closures, shared-cab norms, cash rules, and event-night transport.',
  icons: {
    icon: '/images/square-image.png',
    apple: '/images/square-image.png',
  },
  verification: gscVerification ? { google: gscVerification } : undefined,
  openGraph: {
    title: 'Cloudpeak Shillong | Meghalaya, without the guesswork',
    description: 'Independent Meghalaya travel notes by x3npai, a local in Shillong. Street-checked Sunday closures, shared-cab norms, cash rules, and event-night transport.',
    url: 'https://cloudpeak.in',
    siteName: 'Cloudpeak',
    images: [
      {
        url: 'https://cloudpeak.in/media/hero/laitlum-canyon-hero.webp',
        width: 2400,
        height: 1350,
        alt: 'Laitlum Canyon, Meghalaya, dry grass hilltop with a viewpoint path above a hazy valley',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cloudpeak Shillong | Meghalaya, without the guesswork',
    description: 'Independent Meghalaya travel notes by x3npai, a local in Shillong. Street-checked Sunday closures, shared-cab norms, cash rules, and event-night transport.',
    images: ['https://cloudpeak.in/media/hero/laitlum-canyon-hero.webp'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable} ${plexMono.variable}`}>
      <body className="bg-storeWhite text-midnightNavy font-sans antialiased min-h-screen flex flex-col">
        <div className="scroll-progress" aria-hidden="true" />
        {/* Google Analytics 4 Script */}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}

        {/* Client Error Monitoring Telemetry script */}
        <Script id="client-error-monitor" strategy="afterInteractive">
          {`
            window.addEventListener('error', function(event) {
              if (!event.message) return;
              
              fetch('/api/logs', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  level: 'ERROR',
                  message: event.message,
                  meta: {
                    filename: event.filename,
                    lineno: event.lineno,
                    colno: event.colno,
                    stack: event.error ? event.error.stack : null,
                    url: window.location.href,
                    userAgent: navigator.userAgent
                  }
                })
              }).catch(function(err) {
                console.warn('Failed to send error log to telemetry API:', err);
              });
            });

            window.addEventListener('unhandledrejection', function(event) {
              fetch('/api/logs', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  level: 'ERROR',
                  message: 'Unhandled Promise Rejection: ' + String(event.reason),
                  meta: {
                    reason: String(event.reason),
                    url: window.location.href,
                    userAgent: navigator.userAgent
                  }
                })
              }).catch(function(err) {
                console.warn('Failed to send error log to telemetry API:', err);
              });
            });
          `}
        </Script>

        <OriginalAuthProvider>
          <CartProvider>
            <StoreLayoutWrapper>
              {children}
            </StoreLayoutWrapper>
          </CartProvider>
        </OriginalAuthProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
