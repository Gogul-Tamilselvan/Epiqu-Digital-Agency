import { MessageCircle, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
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
            <Button
              size="lg"
              variant="outline"
              onClick={handleWhatsApp}
              className="rounded-full px-6 py-5 text-sm bg-green-600/10 border-green-600/30 hover:bg-green-600/20 min-w-[160px] hover:scale-105 transition-transform duration-200"
            >
              <MessageCircle className="w-4 h-4 mr-2 text-green-500" />
              WhatsApp
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              onClick={handleInstagram}
              className="rounded-full px-6 py-5 text-sm min-w-[160px] hover:scale-105 transition-transform duration-200"
            >
              <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              Instagram
            </Button>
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
