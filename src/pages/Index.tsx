import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import Services from "@/components/Services";
import Process from "@/components/Process";
import WhyEpiqU from "@/components/WhyEpiqU";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>EpiqU Digital Solutions | Premium Digital Marketing & Branding Agency</title>
        <meta 
          name="description" 
          content="EpiqU is your strategic partner for digital growth. Premium branding, marketing, web development, and creative solutions that transform businesses into industry leaders." 
        />
        <meta name="keywords" content="digital marketing, branding, web development, influencer marketing, social media management, video production, AI solutions" />
        <link rel="canonical" href="https://epiqu.com" />
      </Helmet>
      
      <main className="min-h-screen bg-background overflow-x-hidden">
        <Navbar />
        <Hero />
        <TrustedBy />
        <Services />
        <Process />
        <WhyEpiqU />
        <CTA />
        <Footer />
      </main>
    </>
  );
};

export default Index;
