import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/50 mb-8 opacity-0 animate-fade-up">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-body text-muted-foreground">Digital Excellence, Delivered</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-6 opacity-0 animate-fade-up delay-100">
          We Build Brands That
          <span className="block text-gradient-gold">Command Attention</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-body leading-relaxed opacity-0 animate-fade-up delay-200">
          EpiqU is your strategic partner for digital growth. From bold branding to high-performance marketing, 
          we craft solutions that transform businesses, creators, and visionaries into industry leaders.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-up delay-300">
          <Button variant="gold" size="xl" className="group">
            Start Your Transformation
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button variant="goldOutline" size="xl">
            Explore Our Work
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 pt-12 border-t border-border/30 opacity-0 animate-fade-up delay-400">
          <p className="text-sm text-muted-foreground mb-6 font-body">Trusted by ambitious brands worldwide</p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-muted-foreground/50">
            <span className="text-2xl font-display font-semibold">100+</span>
            <span className="text-sm font-body">Projects Delivered</span>
            <span className="w-px h-8 bg-border hidden sm:block" />
            <span className="text-2xl font-display font-semibold">50+</span>
            <span className="text-sm font-body">Happy Clients</span>
            <span className="w-px h-8 bg-border hidden sm:block" />
            <span className="text-2xl font-display font-semibold">5+</span>
            <span className="text-sm font-body">Years of Excellence</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
