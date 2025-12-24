import { Shield, Zap, Heart, Award } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Built on Trust",
    description: "Transparent communication, honest timelines, and promises we keep. Your success is our reputation."
  },
  {
    icon: Zap,
    title: "Results-Obsessed",
    description: "We don't just deliver projects—we deliver outcomes. Every decision is driven by what moves the needle."
  },
  {
    icon: Heart,
    title: "Genuinely Invested",
    description: "We treat your brand like our own. Your wins are our wins, and we're here for the long haul."
  },
  {
    icon: Award,
    title: "Premium Craft",
    description: "No shortcuts. No templates. Everything we create is custom-built to elevate your unique vision."
  }
];

const WhyEpiqU = () => {
  return (
    <section id="why-us" className="py-24 px-4 bg-card relative overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="container max-w-5xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <span className="inline-block text-sm font-body text-primary uppercase tracking-widest mb-4">
              Why Choose EpiqU
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6">
              Not Just Another
              <span className="text-gradient-gold"> Agency</span>
            </h2>
            <p className="text-lg text-muted-foreground font-body leading-relaxed mb-8">
              We're the team you've been looking for—one that cares as much about your success 
              as you do. We combine strategic thinking with creative excellence to deliver 
              work that truly matters.
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground font-body">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                No long-term contracts
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Clear pricing
              </span>
            </div>
          </div>

          {/* Right - Reasons grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="p-6 rounded-xl bg-background/50 border border-border/50 hover:border-primary/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <reason.icon className="w-5 h-5 text-primary" />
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
