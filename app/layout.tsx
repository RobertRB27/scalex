import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/contexts/LanguageContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ScaleX Ventures - Strategic Business Solutions for SMBs",
  description: "Driving your business with strategic and innovative solutions. Expert accounting, procurement, technology, and operations services for small and medium-sized businesses.",
  keywords: "business consulting, accounting, payroll, procurement, technology solutions, operations strategy, SMB, small business, medium business",
  authors: [{ name: "ScaleX Ventures" }],
  creator: "ScaleX Ventures",
  publisher: "ScaleX Ventures",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://scalexventures.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ScaleX Ventures - Strategic Business Solutions",
    description: "Expert accounting, procurement, technology, and operations services for growing businesses.",
    url: "https://scalexventures.com",
    siteName: "ScaleX Ventures",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ScaleX Ventures - Strategic Business Solutions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ScaleX Ventures - Strategic Business Solutions",
    description: "Expert accounting, procurement, technology, and operations services for growing businesses.",
    creator: "@scalexventures",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}