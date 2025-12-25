import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/useInView";

const reasons = [
  {
    title: "Obsessed with Your Growth",
    description: "We measure our success by yours. Your wins are our wins.",
  },
  {
    title: "No Cookie-Cutter Strategies",
    description: "Generic playbooks don't cut it. We craft strategies that fit like a glove.",
  },
  {
    title: "Always in Your Corner",
    description: "Think of us as your behind-the-scenes power team, available when you need us.",
  },
  {
    title: "End-to-End Execution",
    description: "From the first spark of an idea to the final pixel, we've got you covered.",
  },
];

const WhyEpiqU = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-subtle" />

      <div className="container mx-auto px-6 relative z-10">
        <div 
          ref={ref as React.RefObject<HTMLDivElement>}
          className="max-w-3xl mx-auto text-center"
        >
          <div className={`transition-all duration-700 ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4">
              Why Choose Us
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight mb-6">
              Why brands stick with us
            </h2>
            <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
              We're not just another agency. We're the team that rolls up sleeves, digs deep, and treats your brand like our own obsession.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left mb-10">
            {reasons.map((reason, index) => (
              <div
                key={reason.title}
                className={`glass-card rounded-2xl p-6 hover:scale-[1.02] transition-all duration-500 ${
                  isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: isInView ? `${(index + 1) * 150}ms` : '0ms' }}
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-foreground flex items-center justify-center mt-0.5">
                    <Check className="w-3.5 h-3.5 text-background" />
                  </div>
                  <div>
                    <h4 className="font-display font-medium text-foreground mb-1">{reason.title}</h4>
                    <p className="text-sm text-muted-foreground">{reason.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Button 
            variant="default" 
            size="lg"
            className={`hover:scale-105 transition-all duration-500 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: isInView ? '700ms' : '0ms' }}
          >
            Start Your Journey
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WhyEpiqU;
