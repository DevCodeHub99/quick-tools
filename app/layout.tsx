import type { Metadata, Viewport } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { Analytics } from '@vercel/analytics/react';
import { ServiceWorkerRegistration } from './components/ServiceWorkerRegistration';
import "./globals.css";
import { Toaster } from "sonner";
import '@/sentry.config';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "QuickTools — Dev Utility Platform",
  description:
    "21 powerful, free developer utilities for everyday tasks — no signup required. Works offline.",
  keywords: ["developer tools", "utilities", "JSON formatter", "password generator", "converter"],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "QuickTools",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    url: "https://quicktools.dev",
    title: "QuickTools — Dev Utility Platform",
    description: "21 powerful, free developer utilities for everyday tasks",
    images: [
      {
        url: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 630'><rect fill='%236366f1' width='1200' height='630'/><text x='600' y='315' font-size='80' fill='white' text-anchor='middle' font-weight='bold'>QuickTools</text></svg>",
        width: 1200,
        height: 630,
        alt: "QuickTools",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0f1a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="QuickTools" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 192 192'><rect fill='%236366f1' width='192' height='192'/><text x='96' y='128' font-size='100' fill='white' text-anchor='middle' font-weight='bold'>⚡</text></svg>" />
      </head>
      <body
        className={`${inter.variable} ${geistMono.variable} antialiased`}
        style={{ fontFamily: "var(--font-inter), 'Inter', sans-serif" }}
      >
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "var(--background-elevated)",
              color: "var(--text-primary)",
              border: "1px solid var(--glass-border)",
              borderRadius: "var(--radius-lg)",
              fontSize: "0.875rem",
            },
          }}
        />
        <Analytics />
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
