import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ScrollingServices from "@/components/ScrollingServices";
import LatestWorks from "@/components/LatestWorks";
import Services from "@/components/Services";
import WhoWeAre from "@/components/WhoWeAre";
import Products from "@/components/Products";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    absolute:
      "EpiqU | Digital Marketing, Web Development & Custom Software Agency in Pattukkottai, Thanjavur",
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
  openGraph: {
    title:
      "EpiqU | Digital Marketing, Web Development & Custom Software Agency in Pattukkottai",
    description:
      "Digital marketing, web development and custom software agency in Pattukkottai, Thanjavur. Websites, software and growth campaigns for businesses across Tamil Nadu.",
    url: "https://epiqu.in",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EpiqU | Digital Marketing, Web Dev & Custom Software in Pattukkottai",
    description:
      "Digital marketing, web development and custom software for businesses across Tamil Nadu. Based in Pattukkottai, Thanjavur.",
  },
  alternates: {
    canonical: "https://epiqu.in",
  },
};

const Index = () => {
  return (
    <>
      

      <div className="min-h-screen">
        <Navbar />
        <main>
          <Hero />
          <ScrollingServices />
          <LatestWorks />
          <Services />
          <WhoWeAre />
          <Products />
          <Process />

          <Testimonials />
          <FAQ />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;