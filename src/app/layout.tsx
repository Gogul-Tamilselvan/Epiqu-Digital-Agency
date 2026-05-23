import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Providers } from "@/components/providers";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const siteUrl = "https://epiqu.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "EpiqU Digital Agency | Web, Video, Ads & More",
    template: "%s | EpiqU Digital Agency",
  },
  description:
    "EpiqU is a full-service digital agency delivering web development, custom software, video production, paid advertising, and content creation that grows your business.",
  keywords: [
    "digital agency",
    "web development",
    "custom software",
    "video production",
    "paid advertising",
    "content writing",
    "SEO",
    "branding",
    "EpiqU",
  ],
  authors: [{ name: "EpiqU Digital Agency", url: siteUrl }],
  creator: "EpiqU Digital Agency",
  publisher: "EpiqU Digital Agency",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "EpiqU Digital Agency",
    title: "EpiqU Digital Agency | Web, Video, Ads & More",
    description:
      "Full-service digital agency delivering web development, custom software, video production, paid advertising, and content creation that grows your business.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@EpiqU",
    creator: "@EpiqU",
    title: "EpiqU Digital Agency | Web, Video, Ads & More",
    description:
      "Full-service digital agency delivering web development, custom software, video production, paid advertising, and content creation.",
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  verification: {
    // Add your Google Search Console verification token here when available
    // google: "your-verification-token",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Organization JSON-LD structured data
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "EpiqU Digital Agency",
    url: siteUrl,
    logo: `${siteUrl}/favicon.svg`,
    sameAs: [
      "https://twitter.com/EpiqU",
      "https://www.linkedin.com/company/epiqu",
      "https://www.instagram.com/epiqu",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "hello@epiqu.in",
      availableLanguage: "English",
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "EpiqU Digital Agency",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-transparent text-foreground">
        <Providers>
          <SmoothScroll />
          {children}
          <Toaster />
          <Sonner />
        </Providers>
      </body>
    </html>
  );
}
