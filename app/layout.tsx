import './globals.css'
import { Inter } from 'next/font/google'
import { CartProvider } from '../context/CartContext'
import { AuthProvider as OriginalAuthProvider } from '../context/AuthContext'
import { SITE } from '../lib/site'
import StoreLayoutWrapper from '../components/StoreLayoutWrapper'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata = {
  metadataBase: new URL('https://cloudpeak.in'),
  title: 'Cloudpeak Shillong | Anti-Scam and DIY Local Notes',
  description: 'Straight, street-checked notes for DIY travellers visiting Shillong and Meghalaya, by x3npai, a local in Shillong.',
  icons: {
    icon: '/images/square-image.png',
    apple: '/images/square-image.png',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || 'YOUR_GSC_VERIFICATION_KEY_HERE',
  },
  openGraph: {
    title: 'Cloudpeak Shillong | Anti-Scam and DIY Local Notes',
    description: 'Straight, street-checked notes for DIY travellers visiting Shillong and Meghalaya, by x3npai, a local in Shillong.',
    url: 'https://cloudpeak.in',
    siteName: 'Cloudpeak',
    images: [
      {
        url: 'https://cloudpeak.in/images/dawki-umngot-hero.webp',
        width: 1200,
        height: 800,
        alt: 'Umngot River in Dawki, Meghalaya during clear winter season',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cloudpeak Shillong | Anti-Scam and DIY Local Notes',
    description: 'Straight, street-checked notes for DIY travellers visiting Shillong and Meghalaya, by x3npai, a local in Shillong.',
    images: ['https://cloudpeak.in/images/dawki-umngot-hero.webp'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`} data-scroll-behavior="smooth">
      <body className="bg-storeWhite text-midnightNavy font-sans antialiased min-h-screen flex flex-col">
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
