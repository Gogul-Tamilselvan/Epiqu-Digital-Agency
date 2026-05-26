import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Digital Marketing & Web Development Blog | EpiqU Pattukkottai",
  description:
    "Tips, strategies, and insights on web development, SEO, digital marketing, and custom software from EpiqU — your digital growth partner in Pattukkottai, Thanjavur.",
  keywords: [
    "digital marketing tips Pattukkottai",
    "web development blog Thanjavur",
    "SEO tips Tamil Nadu",
    "business growth Mannargudi",
    "website tips Thiruvarur",
    "software insights Muthupet",
    "online business tips Thanjavur district",
    "EpiqU blog",
    "digital growth Tamil Nadu",
  ],
  openGraph: {
    title: "EpiqU Blog | Digital Growth Insights for Tamil Nadu Businesses",
    description:
      "Practical tips on SEO, web development, paid ads, and software — written for founders and businesses in Tamil Nadu who want to grow online.",
    url: "https://epiqu.in/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EpiqU Blog | Digital Growth Insights for Tamil Nadu Businesses",
    description:
      "Practical tips on SEO, web development, paid ads, and software — written for founders and businesses in Tamil Nadu who want to grow online.",
  },
  alternates: {
    canonical: "https://epiqu.in/blog",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
