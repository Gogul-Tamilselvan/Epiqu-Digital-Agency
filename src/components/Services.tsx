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
    description: "Strategic campaigns that amplify your reach and drive measurable growth across every digital channel."
  },
  {
    icon: Users,
    title: "Influencer Marketing",
    description: "Connect with voices that matter. We build authentic partnerships that resonate with your audience."
  },
  {
    icon: Palette,
    title: "Branding & Identity",
    description: "From logo design to complete brand systems, we create identities that leave lasting impressions."
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "High-performance websites and applications built to convert visitors into loyal customers."
  },
  {
    icon: Video,
    title: "Video Production",
    description: "Compelling video content from concept to final cut—editing, shooting, and everything in between."
  },
  {
    icon: Share2,
    title: "Social Media Management",
    description: "Build communities, drive engagement, and maintain a powerful presence where your audience lives."
  },
  {
    icon: Target,
    title: "Paid Advertising",
    description: "Data-driven ad strategies that maximize ROI and put your brand in front of the right people."
  },
  {
    icon: FileText,
    title: "Resume Services",
    description: "Professional resume and career branding that helps individuals stand out in competitive markets."
  },
  {
    icon: MessageSquare,
    title: "Consultations",
    description: "Expert guidance tailored to your unique challenges. Get clarity, strategy, and a roadmap to success."
  },
  {
    icon: Layers,
    title: "Custom Solutions",
    description: "When standard doesn't cut it, we build bespoke digital solutions designed around your vision."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 px-4 bg-card relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-body text-primary uppercase tracking-widest mb-4">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6">
            Solutions That Drive
            <span className="text-gradient-gold"> Real Results</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
            Every service is crafted to deliver outcomes, not just outputs. 
            We focus on what matters: your growth.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-6 rounded-xl bg-gradient-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-lg hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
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
      </div>
    </section>
  );
};

export default Services;
