import type { Metadata, Viewport } from "next";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Providers } from "@/components/providers";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const siteUrl = "https://epiqu.in";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "EpiqU | Digital Marketing, Web Development & Custom Software Agency in Pattukkottai, Thanjavur",
    template: "%s | EpiqU Digital Agency",
  },
  description:
    "EpiqU is a digital marketing, web development & custom software agency in Pattukkottai, Thanjavur. We help businesses across Tamil Nadu grow with high-performance websites, bespoke software, SEO and paid ads.",
  keywords: [
    "digital marketing agency Pattukkottai",
    "web development Pattukkottai",
    "custom software Pattukkottai",
    "digital agency Thanjavur",
    "web development Thanjavur",
    "software development Thanjavur",
    "digital marketing Mannargudi",
    "web design Mannargudi",
    "website development Mannargudi",
    "digital agency Muthupet",
    "web development Muthupet",
    "digital marketing Thiruvarur",
    "web design Thiruvarur",
    "software company Thiruvarur",
    "SEO agency Thanjavur district",
    "website design Tamil Nadu",
    "paid ads agency Pattukkottai",
    "Google ads Thanjavur",
    "Meta ads Tamil Nadu",
    "EpiqU",
    "EpiqU Pattukkottai",
    "best digital agency Thanjavur district",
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
    locale: "en_IN",
    url: siteUrl,
    siteName: "EpiqU Digital Agency",
    title:
      "EpiqU | Digital Marketing, Web Development & Custom Software Agency in Pattukkottai",
    description:
      "Digital marketing, web development and custom software agency based in Pattukkottai, Thanjavur. We build websites, software and growth campaigns for businesses across Tamil Nadu.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "EpiqU — Digital Agency in Pattukkottai, Thanjavur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@EpiqU",
    creator: "@EpiqU",
    title: "EpiqU | Digital Marketing, Web Dev & Custom Software in Pattukkottai",
    description:
      "Digital marketing, web development and custom software for businesses across Tamil Nadu. Based in Pattukkottai, Thanjavur.",
    images: [
      {
        url: "/og-image.jpg",
        alt: "EpiqU Digital Agency — Pattukkottai, Thanjavur",
      },
    ],
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Pattukkottai, Thanjavur, Tamil Nadu",
    "geo.position": "10.4220;79.3196",
    ICBM: "10.4220, 79.3196",
    "content-language": "en-IN",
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
  // LocalBusiness + ProfessionalService JSON-LD structured data
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    name: "EpiqU Digital Agency",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    image: `${siteUrl}/og-image.jpg`,
    description:
      "Digital marketing, web development and custom software agency in Pattukkottai serving businesses across Thanjavur and Tamil Nadu. SEO, paid ads, websites, ERP, CRM and automation under one roof.",
    telephone: "+91-XXXXXXXXXX",
    email: "hello@epiqu.in",
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Pattukkottai",
      addressLocality: "Pattukkottai",
      addressRegion: "Tamil Nadu",
      postalCode: "614601",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 10.422,
      longitude: 79.3196,
    },
    areaServed: ["Pattukkottai", "Thanjavur", "Tamil Nadu", "India"],
    serviceType: [
      "Digital Marketing",
      "Web Development",
      "Custom Software Development",
      "SEO Services",
      "Paid Advertising",
      "Content Writing",
      "Video Production",
      "Brand Identity Design",
    ],
    sameAs: [
      "https://www.instagram.com/epiqu.in",
      "https://www.linkedin.com/company/epiqu",
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "19:00",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "15",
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
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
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
