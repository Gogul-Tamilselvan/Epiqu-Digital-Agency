import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

// Import photos
import digitalMarketingPhoto from "@/assets/services/digital-marketing-photo.jpg";
import influencerMarketingPhoto from "@/assets/services/influencer-marketing-photo.jpg";
import brandingPhoto from "@/assets/services/branding-photo.jpg";
import logoDesignPhoto from "@/assets/services/logo-design-photo.jpg";
import webDevelopmentPhoto from "@/assets/services/web-development-photo.jpg";
import ugcCreationPhoto from "@/assets/services/ugc-creation-photo.jpg";
import videoEditingPhoto from "@/assets/services/video-editing-photo.jpg";
import videoProductionPhoto from "@/assets/services/video-production-photo.jpg";
import socialMediaPhoto from "@/assets/services/social-media-photo.jpg";
import paidAdvertisingPhoto from "@/assets/services/paid-advertising-photo.jpg";

interface ServiceCardProps {
  image: string;
  title: string;
  index: number;
}

const ServiceCard = ({ image, title, index }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex-shrink-0 w-[220px] md:w-[260px] h-[320px] md:h-[380px] rounded-2xl overflow-hidden cursor-pointer"
    >
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Arrow button */}
      <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
        <ArrowUpRight className="w-5 h-5 text-white" />
      </div>

      {/* Title */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3 className="text-lg md:text-xl font-display font-medium text-white">
          {title}
        </h3>
      </div>
    </motion.div>
  );
};

const services = [
  { image: digitalMarketingPhoto, title: "Digital Marketing" },
  { image: influencerMarketingPhoto, title: "Influencer Marketing" },
  { image: brandingPhoto, title: "Branding" },
  { image: logoDesignPhoto, title: "Logo Design" },
  { image: webDevelopmentPhoto, title: "Web Development" },
  { image: ugcCreationPhoto, title: "UGC Creation" },
  { image: videoEditingPhoto, title: "Video Editing" },
  { image: videoProductionPhoto, title: "Video Production" },
  { image: socialMediaPhoto, title: "Social Media" },
  { image: paidAdvertisingPhoto, title: "Paid Advertising" },
];

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section ref={sectionRef} id="services" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 noise-overlay" />

      {/* Parallax element */}
      <motion.div
        style={{ y }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-gradient-radial opacity-20 blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          {/* Left - Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-foreground" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">Our services</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-foreground tracking-tight italic">
              What we can do<br />for you
            </h2>
          </motion.div>

          {/* Right - Description & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-md"
          >
            <p className="text-muted-foreground mb-6">
              From strategy to execution, we provide comprehensive digital solutions tailored to your needs.
            </p>
            <Button variant="outline" className="gap-2 rounded-full">
              See our services
              <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center -mr-2">
                <ArrowUpRight className="w-4 h-4 text-background" />
              </div>
            </Button>
          </motion.div>
        </div>

        {/* Services Cards - Horizontal Scroll */}
        <div className="relative -mx-6 px-6">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                image={service.image}
                title={service.title}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
