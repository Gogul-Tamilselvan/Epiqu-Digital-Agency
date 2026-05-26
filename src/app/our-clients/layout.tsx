import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Stories & Reviews | EpiqU Digital Agency Pattukkottai",
  description:
    "See how businesses across Tamil Nadu grew with EpiqU. Real client stories, reviews, and results from web development, digital marketing, and custom software projects.",
  keywords: [
    "digital agency reviews Pattukkottai",
    "web development testimonials Thanjavur",
    "client results Mannargudi",
    "EpiqU reviews",
    "satisfied clients Thanjavur district",
    "best agency Pattukkottai",
    "business growth stories Tamil Nadu",
    "website client reviews Thiruvarur",
    "EpiqU client success Muthupet",
  ],
  openGraph: {
    title: "EpiqU Client Stories | Brands That Made the Epic Move",
    description:
      "From packaging brands to photography studios — read how our clients in Tamil Nadu scaled their business with EpiqU's digital solutions.",
    url: "https://epiqu.in/our-clients",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EpiqU Client Stories | Brands That Made the Epic Move",
    description:
      "From packaging brands to photography studios — read how our clients in Tamil Nadu scaled their business with EpiqU's digital solutions.",
  },
  alternates: {
    canonical: "https://epiqu.in/our-clients",
  },
};

export default function OurClientsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
