import { Shield, Zap, Heart, Award, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const reasons = [
  {
    icon: Shield,
    title: "Built on Trust",
    description: "Transparent communication, honest timelines, and promises we keep."
  },
  {
    icon: Zap,
    title: "Results-Obsessed",
    description: "Every decision is driven by what moves the needle for your business."
  },
  {
    icon: Heart,
    title: "Genuinely Invested",
    description: "We treat your brand like our own. Your wins are our wins."
  },
  {
    icon: Award,
    title: "Premium Craft",
    description: "Everything we create is custom-built to elevate your unique vision."
  }
];

const WhyEpiqU = () => {
  return (
    <section id="about" className="py-32 px-4 relative overflow-hidden noise-overlay">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-card via-background to-card" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-body text-primary uppercase tracking-widest mb-6">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
              Empowering businesses with{" "}
              <span className="text-gradient-teal">AI-driven digital solutions</span>
              {" "}to streamline workflows and enable smarter decisions.
            </h2>
            <p className="text-lg text-muted-foreground font-body leading-relaxed mb-8">
              We empower businesses with creative digital solutions designed to simplify workflows, 
              unlock deeper insights, and drive smarter decisions. Our platform ensures seamless 
              project management, enabling teams to operate more efficiently and innovate with confidence.
            </p>
            
            <div className="flex flex-wrap gap-8 mb-10 text-sm font-body">
              <div>
                <p className="text-muted-foreground mb-1">Project:</p>
                <p className="font-semibold">Technology</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Category:</p>
                <p className="font-semibold">Digital Solutions</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Year:</p>
                <p className="font-semibold">2025</p>
              </div>
            </div>

            <Button variant="teal" size="lg" className="group">
              Book a Free Call
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
          </div>

          {/* Right - Reasons grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reasons.map((reason, index) => (
              <div
                key={reason.title}
                className="p-6 rounded-2xl glass-card hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                  <reason.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-display font-semibold mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyEpiqU;
