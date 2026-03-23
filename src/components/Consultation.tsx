import { MessageCircle, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EpicButton } from "@/components/ui/EpicButton";
import Cal from "@calcom/embed-react";
import { useInView } from "@/hooks/useInView";

const Consultation = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const handleWhatsApp = () => {
    window.open("https://wa.me/918807180098", "_blank");
  };

  const handleInstagram = () => {
    window.open("https://instagram.com/epiqu", "_blank");
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />

      <div className="container mx-auto px-6 relative z-10">
        <div 
          ref={ref as React.RefObject<HTMLDivElement>}
          className="max-w-4xl mx-auto text-center"
        >
          <div 
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-6 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Calendar className="w-4 h-4" />
            Free Consultation
          </div>

          <h2 
            className={`text-4xl md:text-5xl lg:text-6xl font-display font-medium text-foreground tracking-tight mb-6 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: isInView ? '100ms' : '0ms' }}
          >
            Let's discuss your project
          </h2>

          <p 
            className={`text-lg text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: isInView ? '200ms' : '0ms' }}
          >
            Book a free 15-minute consultation call or connect with us directly on WhatsApp or Instagram.
          </p>

          {/* Cal.com Embed */}
          <div 
            className={`mb-10 rounded-2xl overflow-hidden border border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
            }`}
            style={{ transitionDelay: isInView ? '300ms' : '0ms' }}
          >
            <Cal
              calLink="gogultamilselvan-qglzbe/15-min-digital-kickstart"
              style={{ width: "100%", height: "100%", overflow: "scroll" }}
              config={{
                layout: "month_view",
                theme: "dark",
              }}
            />
          </div>

          {/* Social Options */}
          <p 
            className={`text-sm text-muted-foreground mb-4 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: isInView ? '400ms' : '0ms' }}
          >
            Or reach out directly:
          </p>
          <div 
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: isInView ? '500ms' : '0ms' }}
          >
            <EpicButton
              onClick={handleWhatsApp}
              className="min-w-[160px]"
            >
              WhatsApp
            </EpicButton>
            
            <EpicButton
              onClick={handleInstagram}
              className="min-w-[160px]"
            >
              Instagram
            </EpicButton>
          </div>

          <p 
            className={`mt-6 text-sm text-muted-foreground transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: isInView ? '600ms' : '0ms' }}
          >
            No commitment required • 100% free • Response within 24 hours
          </p>
        </div>
      </div>
    </section>
  );
};

export default Consultation;
