import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ScrollingServices from "@/components/ScrollingServices";
import Services from "@/components/Services";
import TrustedBy from "@/components/TrustedBy";
import WhyEpiqU from "@/components/WhyEpiqU";
import Products from "@/components/Products";
import Consultation from "@/components/Consultation";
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
          <TrustedBy />
          <Services />
          <WhyEpiqU />
          <Products />
          <Consultation />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;