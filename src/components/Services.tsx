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
  Layers
} from "lucide-react";

const services = [
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description: "Strategic campaigns that amplify your reach and drive measurable growth.",
    number: "01"
  },
  {
    icon: Users,
    title: "Influencer Marketing",
    description: "Connect with voices that matter and resonate with your audience.",
    number: "02"
  },
  {
    icon: Palette,
    title: "Branding & Identity",
    description: "Create identities that leave lasting impressions in the market.",
    number: "03"
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "High-performance websites built to convert visitors into customers.",
    number: "04"
  },
  {
    icon: Video,
    title: "Video Production",
    description: "Compelling video content from concept to final cut.",
    number: "05"
  },
  {
    icon: Share2,
    title: "Social Media",
    description: "Build communities and maintain a powerful online presence.",
    number: "06"
  },
];

const Services = () => {
  return (
    <section id="services" className="py-32 px-4 relative overflow-hidden noise-overlay">
      {/* Background effects */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-card/50 to-transparent" />
      
      <div className="container max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-body text-primary uppercase tracking-widest mb-6">
            Key Features
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6">
            Our <span className="italic">AI Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
            Driving smarter business with advanced digital services tailored to your unique needs.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-6 rounded-2xl glass-card hover:border-primary/30 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-sm font-display text-muted-foreground/50">{service.number}</span>
              </div>
              <h3 className="text-xl font-display font-semibold mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional services row */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {[
            { icon: Target, label: "Paid Advertising" },
            { icon: FileText, label: "Resume Services" },
            { icon: MessageSquare, label: "Consultations" },
            { icon: Layers, label: "Custom Solutions" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-secondary/50 border border-border/50 hover:border-primary/30 transition-all cursor-default"
            >
              <item.icon className="w-4 h-4 text-primary" />
              <span className="text-sm font-body text-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
