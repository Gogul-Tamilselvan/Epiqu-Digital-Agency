import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Briefcase } from "lucide-react";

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
}

const ServiceCard = ({ image, title }: ServiceCardProps) => {
  return (
    <div className="group relative flex-shrink-0 w-[220px] md:w-[260px] h-[320px] md:h-[380px] rounded-2xl overflow-hidden cursor-pointer">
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
    </div>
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

  // Duplicate services for seamless loop
  const duplicatedServices = [...services, ...services];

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
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-foreground" />
            </div>
            <span className="text-sm font-medium text-muted-foreground">Our services</span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-display font-medium text-foreground leading-[1.1] tracking-tight mb-6">
            What we can do<br />for you
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            From strategy to execution, we provide comprehensive digital solutions tailored to your needs.
          </p>
        </motion.div>

        {/* Services Cards - Auto Scrolling */}
        <div className="relative overflow-hidden">
          {/* Gradient masks for smooth edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          
          <motion.div
            className="flex gap-4"
            animate={{
              x: [0, -50 * services.length * 5.5],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
              },
            }}
          >
            {duplicatedServices.map((service, index) => (
              <ServiceCard
                key={`${service.title}-${index}`}
                image={service.image}
                title={service.title}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;
