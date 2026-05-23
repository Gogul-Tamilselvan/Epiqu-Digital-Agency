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
  title: "EpiqU Digital Agency | Web Development, Video, Ads & More",
  description:
    "EpiqU is a full-service digital agency. We build high-performance websites, custom software, cinematic videos, and run paid ad campaigns that grow your business.",
  keywords: [
    "digital agency India",
    "web development agency",
    "custom software development",
    "video production agency",
    "paid advertising agency",
    "content writing services",
    "EpiqU",
  ],
  openGraph: {
    title: "EpiqU Digital Agency | Web Development, Video, Ads & More",
    description:
      "Full-service digital agency delivering web development, custom software, video production, and paid advertising that grows your business.",
    url: "https://epiqu.in",
    type: "website",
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