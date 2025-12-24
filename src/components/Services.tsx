import { motion } from "framer-motion";
import {
  Megaphone,
  Users,
  Palette,
  Globe,
  Video,
  Share2,
  ArrowUpRight,
  LucideIcon,
} from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
  index: number;
}

const ServiceCard = ({ icon: Icon, title, description, className = "", index }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`group relative overflow-hidden rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:scale-[1.02] glass-card hover:bg-secondary/80 ${className}`}
    >
      {/* Noise overlay */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none">
        <svg className="w-full h-full">
          <filter id={`noise-${title.replace(/\s/g, '')}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#noise-${title.replace(/\s/g, '')})`} />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-foreground/10 transition-colors">
            <Icon className="w-6 h-6 text-foreground" />
          </div>
          <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        
        <h3 className="text-lg md:text-xl font-display font-semibold text-foreground mb-2">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>

      {/* Gradient border on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-foreground/10" />
    </motion.div>
  );
};

const services = [
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description: "Data-driven strategies that amplify your reach and convert audiences into loyal customers.",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    description: "Craft memorable brand experiences with stunning visuals that stand out.",
  },
  {
    icon: Users,
    title: "Influencer Marketing",
    description: "Connect with authentic voices that resonate with your target market.",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Beautiful, fast, and functional websites that drive results and conversions.",
  },
  {
    icon: Video,
    title: "Video Production",
    description: "Compelling visual content that tells your story and engages viewers.",
  },
  {
    icon: Share2,
    title: "Social Media",
    description: "Strategic presence management that builds community and engagement.",
  },
];

const Services = () => {
  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background with noise */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="absolute inset-0 noise-overlay" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight mb-4">
            Everything you need to grow
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive digital solutions designed to elevate your brand and accelerate your business growth.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {/* Large card - Digital Marketing */}
          <ServiceCard
            icon={services[0].icon}
            title={services[0].title}
            description={services[0].description}
            className="md:col-span-2 lg:col-span-2 min-h-[180px]"
            index={0}
          />

          {/* Regular card - Graphic Design */}
          <ServiceCard
            icon={services[1].icon}
            title={services[1].title}
            description={services[1].description}
            className="min-h-[180px]"
            index={1}
          />

          {/* Regular card - Influencer Marketing */}
          <ServiceCard
            icon={services[2].icon}
            title={services[2].title}
            description={services[2].description}
            className="min-h-[180px]"
            index={2}
          />

          {/* Large card - Web Development */}
          <ServiceCard
            icon={services[3].icon}
            title={services[3].title}
            description={services[3].description}
            className="md:col-span-2 lg:col-span-2 min-h-[180px]"
            index={3}
          />

          {/* Large card - Video Production */}
          <ServiceCard
            icon={services[4].icon}
            title={services[4].title}
            description={services[4].description}
            className="md:col-span-2 lg:col-span-2 min-h-[180px]"
            index={4}
          />

          {/* Regular card - Social Media */}
          <ServiceCard
            icon={services[5].icon}
            title={services[5].title}
            description={services[5].description}
            className="min-h-[180px]"
            index={5}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
