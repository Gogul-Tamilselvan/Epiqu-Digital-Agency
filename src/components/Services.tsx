import {
  Megaphone,
  Users,
  Palette,
  Globe,
  Video,
  Share2,
  ArrowRight,
  LucideIcon,
} from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  gradient: string;
  className?: string;
}

const ServiceCard = ({ icon: Icon, title, gradient, className = "" }: ServiceCardProps) => {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl p-6 cursor-pointer transition-all duration-500 hover:scale-[1.02] ${gradient} ${className}`}
    >
      {/* Grain overlay */}
      <div className="absolute inset-0 opacity-20 mix-blend-overlay">
        <svg className="w-full h-full">
          <filter id={`grain-${title.replace(/\s/g, '')}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#grain-${title.replace(/\s/g, '')})`} />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between">
        <div>
          <h3 className="text-xl md:text-2xl font-display font-semibold text-white mb-4">
            {title}
          </h3>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white transition-colors group/link"
          >
            LEARN MORE
            <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
          </a>
        </div>

        {/* Icon */}
        <div className="absolute bottom-4 right-4 opacity-30 group-hover:opacity-50 transition-opacity">
          <Icon className="w-20 h-20 text-white" strokeWidth={1} />
        </div>
      </div>

      {/* Hover glow effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/20 to-transparent" />
    </div>
  );
};

const services = [
  {
    icon: Megaphone,
    title: "Digital Marketing",
    gradient: "gradient-red",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    gradient: "gradient-purple",
  },
  {
    icon: Users,
    title: "Influencer Marketing",
    gradient: "gradient-blue",
  },
  {
    icon: Globe,
    title: "Web Development",
    gradient: "gradient-green",
  },
  {
    icon: Video,
    title: "Video Production",
    gradient: "gradient-orange",
  },
  {
    icon: Share2,
    title: "Social Media",
    gradient: "gradient-cyan",
  },
];

const Services = () => {
  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden noise-overlay">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-gradient-subtle" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight mb-4">
            Everything you need to grow
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive digital solutions designed to elevate your brand and accelerate your business growth.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {/* Large card - Digital Marketing */}
          <ServiceCard
            icon={services[0].icon}
            title={services[0].title}
            gradient={services[0].gradient}
            className="md:col-span-2 lg:col-span-2 min-h-[220px]"
          />

          {/* Regular card - Graphic Design */}
          <ServiceCard
            icon={services[1].icon}
            title={services[1].title}
            gradient={services[1].gradient}
            className="min-h-[220px]"
          />

          {/* Regular card - Influencer Marketing */}
          <ServiceCard
            icon={services[2].icon}
            title={services[2].title}
            gradient={services[2].gradient}
            className="min-h-[200px]"
          />

          {/* Large card - Web Development */}
          <ServiceCard
            icon={services[3].icon}
            title={services[3].title}
            gradient={services[3].gradient}
            className="md:col-span-2 lg:col-span-2 min-h-[200px]"
          />

          {/* Large card - Video Production */}
          <ServiceCard
            icon={services[4].icon}
            title={services[4].title}
            gradient={services[4].gradient}
            className="md:col-span-2 lg:col-span-2 min-h-[200px]"
          />

          {/* Regular card - Social Media */}
          <ServiceCard
            icon={services[5].icon}
            title={services[5].title}
            gradient={services[5].gradient}
            className="min-h-[200px]"
          />
        </div>
      </div>
    </section>
  );
};

export default Services;
