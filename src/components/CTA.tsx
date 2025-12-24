import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";

const CTA = () => {
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="absolute inset-0 dot-pattern opacity-20" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-3xl p-12 md:p-16 text-center shadow-soft">
            {/* Icon */}
            <div className="w-16 h-16 rounded-2xl bg-foreground mx-auto mb-8 flex items-center justify-center">
              <Mail className="w-8 h-8 text-background" />
            </div>

            <h2 className="text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight mb-4">
              Ready to transform your digital presence?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
              Let's discuss how we can help you achieve your goals. Book a free consultation and discover what's possible.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="default" size="xl">
                Book a Consultation
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="xl">
                View Our Work
              </Button>
            </div>

            {/* Trust line */}
            <p className="mt-8 text-sm text-muted-foreground">
              No commitment required • Free 30-minute call • Response within 24 hours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;