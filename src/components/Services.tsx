import {
  Megaphone,
  Users,
  Palette,
  Globe,
  Video,
  Share2,
  Target,
  FileText,
  MessageSquare,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description: "Data-driven strategies that amplify your reach and convert audiences.",
  },
  {
    icon: Users,
    title: "Influencer Marketing",
    description: "Connect with authentic voices that resonate with your target market.",
  },
  {
    icon: Palette,
    title: "Branding & Identity",
    description: "Craft memorable brand experiences that stand out in crowded markets.",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "Beautiful, fast, and functional websites that drive results.",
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

const additionalServices = [
  { icon: Target, label: "Paid Advertising" },
  { icon: FileText, label: "Resume Services" },
  { icon: MessageSquare, label: "Consultations" },
  { icon: Sparkles, label: "Custom Solutions" },
];

const Services = () => {
  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="absolute inset-0 dot-pattern opacity-30" />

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

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {services.map((service) => (
            <div
              key={service.title}
              className="group glass-card rounded-xl p-6 hover:shadow-soft transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                  <service.icon className="w-5 h-5 text-foreground" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-base font-display font-medium text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {additionalServices.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/50 hover:bg-secondary transition-colors cursor-default"
            >
              <item.icon className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;