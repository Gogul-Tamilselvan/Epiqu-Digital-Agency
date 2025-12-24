import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ScrollingServices from "@/components/ScrollingServices";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import WhyEpiqU from "@/components/WhyEpiqU";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>EpiqU Digital Solutions | Smart Digital Agency</title>
        <meta
          name="description"
          content="EpiqU is your strategic partner for digital growth. Premium branding, marketing, web development, and custom solutions that transform businesses."
        />
        <meta name="keywords" content="digital agency, branding, marketing, web development, digital solutions" />
      </Helmet>

      <div className="noise-overlay min-h-screen bg-background">
        <Navbar />
        <main>
          <Hero />
          <ScrollingServices />
          <Services />
          <Portfolio />
          <Process />
          <Testimonials />
          <WhyEpiqU />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;