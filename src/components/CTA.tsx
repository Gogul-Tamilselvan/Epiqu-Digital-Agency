import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const CTA = () => {
  return (
    <section id="contact" className="py-32 px-4 relative overflow-hidden noise-overlay">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-glow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial-teal opacity-40" />
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="container max-w-4xl mx-auto relative z-10">
        <div className="text-center p-12 sm:p-16 rounded-3xl glass-card border-glow">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-8">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6">
            Ready to Transform Your
            <br />
            <span className="text-gradient-teal">Business with AI?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body mb-10 leading-relaxed">
            Unlock the power of AI for your business with tailored strategies, automation, 
            and LLM-powered solutions. Let's build something extraordinary together.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="teal" size="xl" className="group animate-pulse-glow">
              Book a Free AI Strategy Call
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="glass" size="xl">
              Explore Capabilities
            </Button>
          </div>

          <p className="mt-8 text-sm text-muted-foreground font-body">
            Trusted by 8500+ Companies across 40 countries
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
