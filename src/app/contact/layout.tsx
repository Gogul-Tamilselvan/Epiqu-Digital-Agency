import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact EpiqU | Digital Agency in Pattukkottai, Thanjavur | Get a Free Quote",
  description:
    "Get in touch with EpiqU — the leading digital marketing and web development agency in Pattukkottai, Thanjavur. Free consultation for websites, software, and ads.",
  keywords: [
    "contact digital agency Pattukkottai",
    "hire web developer Thanjavur",
    "get website quote Mannargudi",
    "digital marketing enquiry Thiruvarur",
    "free consultation web development Tamil Nadu",
    "contact EpiqU",
    "website quote Muthupet",
    "software development enquiry Thanjavur district",
    "best agency contact Pattukkottai",
  ],
  openGraph: {
    title: "Contact EpiqU | Let's Build Something Epic",
    description:
      "Ready to grow your business online? Contact EpiqU in Pattukkottai, Thanjavur for web development, custom software, and digital marketing. Free quote available.",
    url: "https://epiqu.in/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact EpiqU | Let's Build Something Epic",
    description:
      "Ready to grow your business online? Contact EpiqU in Pattukkottai, Thanjavur for web development, custom software, and digital marketing. Free quote available.",
  },
  alternates: {
    canonical: "https://epiqu.in/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
