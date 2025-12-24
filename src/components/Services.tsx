import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Megaphone,
  Users,
  Palette,
  Globe,
  Video,
  Share2,
  ArrowUpRight,
  LucideIcon,
  Paintbrush,
  Camera,
  PenTool,
  Target,
  FileText,
  MessageSquare,
  Sparkles,
  Film,
  Scissors,
} from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  className?: string;
  index: number;
}

const ServiceCard = ({ icon: Icon, title, className = "", index }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`group relative overflow-hidden rounded-2xl p-5 cursor-pointer transition-all duration-300 hover:scale-[1.02] glass-card hover:bg-secondary/80 ${className}`}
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
      <div className="relative z-10 h-full flex flex-col justify-between">
        <div className="flex items-start justify-between mb-3">
          <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-foreground/10 transition-colors">
            <Icon className="w-5 h-5 text-foreground" />
          </div>
          <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        
        <h3 className="text-sm md:text-base font-display font-medium text-foreground">
          {title}
        </h3>
      </div>

      {/* Gradient border on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-foreground/10" />
    </motion.div>
  );
};

const services = [
  { icon: Megaphone, title: "Digital Marketing" },
  { icon: Users, title: "Influencer Marketing" },
  { icon: Palette, title: "Branding" },
  { icon: Paintbrush, title: "Logo Design" },
  { icon: Globe, title: "Web Development" },
  { icon: Camera, title: "UGC Creation" },
  { icon: Scissors, title: "Video Editing" },
  { icon: Film, title: "Video Production & Shooting" },
  { icon: Share2, title: "Social Media Management" },
  { icon: Target, title: "Paid Advertising" },
  { icon: FileText, title: "Resume & Profile Services" },
  { icon: MessageSquare, title: "Business & Digital Consultation" },
  { icon: Sparkles, title: "Custom Digital Solutions" },
  { icon: PenTool, title: "Content Writing" },
];

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.3]);

  return (
    <section ref={sectionRef} id="services" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background with parallax */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="absolute inset-0 noise-overlay" />
      
      {/* Parallax floating elements */}
      <motion.div
        style={{ y: y1, opacity }}
        className="absolute top-20 left-10 w-72 h-72 rounded-full bg-gradient-to-br from-muted/20 to-transparent blur-3xl"
      />
      <motion.div
        style={{ y: y2, opacity }}
        className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-gradient-to-br from-muted/15 to-transparent blur-3xl"
      />
      <motion.div
        style={{ y: y1 }}
        className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full bg-gradient-radial opacity-30 blur-2xl"
      />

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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-w-6xl mx-auto">
          {/* Row 1 - Digital Marketing (large) */}
          <ServiceCard
            icon={services[0].icon}
            title={services[0].title}
            className="col-span-2 min-h-[140px]"
            index={0}
          />
          <ServiceCard
            icon={services[1].icon}
            title={services[1].title}
            className="min-h-[140px]"
            index={1}
          />
          <ServiceCard
            icon={services[2].icon}
            title={services[2].title}
            className="min-h-[140px]"
            index={2}
          />

          {/* Row 2 */}
          <ServiceCard
            icon={services[3].icon}
            title={services[3].title}
            className="min-h-[140px]"
            index={3}
          />
          <ServiceCard
            icon={services[4].icon}
            title={services[4].title}
            className="col-span-2 min-h-[140px]"
            index={4}
          />
          <ServiceCard
            icon={services[5].icon}
            title={services[5].title}
            className="min-h-[140px]"
            index={5}
          />

          {/* Row 3 */}
          <ServiceCard
            icon={services[6].icon}
            title={services[6].title}
            className="min-h-[140px]"
            index={6}
          />
          <ServiceCard
            icon={services[7].icon}
            title={services[7].title}
            className="col-span-2 min-h-[140px]"
            index={7}
          />
          <ServiceCard
            icon={services[8].icon}
            title={services[8].title}
            className="min-h-[140px]"
            index={8}
          />

          {/* Row 4 */}
          <ServiceCard
            icon={services[9].icon}
            title={services[9].title}
            className="col-span-2 min-h-[140px]"
            index={9}
          />
          <ServiceCard
            icon={services[10].icon}
            title={services[10].title}
            className="col-span-2 min-h-[140px]"
            index={10}
          />

          {/* Row 5 */}
          <ServiceCard
            icon={services[11].icon}
            title={services[11].title}
            className="col-span-2 min-h-[140px]"
            index={11}
          />
          <ServiceCard
            icon={services[12].icon}
            title={services[12].title}
            className="min-h-[140px]"
            index={12}
          />
          <ServiceCard
            icon={services[13].icon}
            title={services[13].title}
            className="min-h-[140px]"
            index={13}
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
