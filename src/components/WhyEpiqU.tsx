import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const reasons = [
  {
    title: "Tailored Solutions",
    description: "Every strategy is custom-built for your unique goals and challenges.",
  },
  {
    title: "Proven Results",
    description: "Track record of delivering measurable growth across industries.",
  },
  {
    title: "Dedicated Partnership",
    description: "We work as an extension of your team, invested in your success.",
  },
  {
    title: "Full-Stack Expertise",
    description: "From strategy to execution, we handle every aspect of digital.",
  },
];

const WhyEpiqU = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="absolute inset-0 bg-gradient-radial opacity-40" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4">
                Why Choose Us
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight mb-6">
                Built different, delivers better
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We don't believe in one-size-fits-all solutions. Every project receives our complete attention, combining creative excellence with strategic precision.
              </p>

              <div className="space-y-4 mb-8">
                {reasons.map((reason) => (
                  <div key={reason.title} className="flex gap-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-foreground flex items-center justify-center mt-0.5">
                      <Check className="w-3.5 h-3.5 text-background" />
                    </div>
                    <div>
                      <h4 className="font-display font-medium text-foreground mb-1">{reason.title}</h4>
                      <p className="text-sm text-muted-foreground">{reason.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button variant="default" size="lg">
                Start Your Journey
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>

            {/* Right Content - Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card rounded-2xl p-8 text-center">
                <div className="text-5xl font-display font-bold text-foreground mb-2">98%</div>
                <p className="text-sm text-muted-foreground">Client Satisfaction</p>
              </div>
              <div className="glass-card rounded-2xl p-8 text-center mt-8">
                <div className="text-5xl font-display font-bold text-foreground mb-2">150+</div>
                <p className="text-sm text-muted-foreground">Projects Delivered</p>
              </div>
              <div className="glass-card rounded-2xl p-8 text-center">
                <div className="text-5xl font-display font-bold text-foreground mb-2">5x</div>
                <p className="text-sm text-muted-foreground">Average ROI</p>
              </div>
              <div className="glass-card rounded-2xl p-8 text-center mt-8">
                <div className="text-5xl font-display font-bold text-foreground mb-2">24/7</div>
                <p className="text-sm text-muted-foreground">Support Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyEpiqU;