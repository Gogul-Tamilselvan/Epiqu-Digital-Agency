import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-24 px-4 bg-background relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-card via-background to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container max-w-4xl mx-auto relative z-10">
        <div className="text-center p-12 sm:p-16 rounded-3xl bg-gradient-card border border-primary/20 shadow-gold-glow">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6">
            Ready to Become
            <span className="text-gradient-gold"> Unforgettable?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body mb-10 leading-relaxed">
            Every great brand starts with a single conversation. Let's discuss your vision 
            and build something extraordinary together. No pressure, no obligations—just 
            genuine expertise at your service.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="premium" size="xl" className="group">
              <Mail className="w-5 h-5" />
              Book a Free Consultation
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

          <p className="mt-8 text-sm text-muted-foreground font-body">
            Typically respond within 24 hours
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
