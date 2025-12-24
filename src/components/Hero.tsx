import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="absolute inset-0 bg-gradient-radial opacity-60" />
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* Floating gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-muted/50 to-transparent blur-3xl opacity-50 animate-pulse-soft" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-accent/30 to-transparent blur-3xl opacity-40 animate-pulse-soft delay-200" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Announcement Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-8">
            <Sparkles className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Introducing Smart Digital Solutions</span>
            <a href="#services" className="text-sm font-medium text-foreground hover:underline inline-flex items-center gap-1">
              Learn more
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up delay-100 text-5xl md:text-6xl lg:text-7xl font-display font-medium text-foreground leading-[1.1] tracking-tight mb-6">
            Modern Solutions for{" "}
            <span className="block">Digital Growth</span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-up delay-200 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Highly customizable digital services for building modern brands and businesses that look and feel the way you mean it.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-up delay-300 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="default" size="lg" className="min-w-[180px]">
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="lg" className="min-w-[180px]">
              Request a demo
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="animate-fade-up delay-500 mt-16 pt-8 border-t border-border/50">
            <p className="text-sm text-muted-foreground mb-6">
              Trusted by Founders and Entrepreneurs from all over the world
            </p>

            {/* Avatar stack */}
            <div className="flex items-center justify-center gap-6 flex-wrap">
              <div className="flex -space-x-3">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-muted to-accent border-2 border-background flex items-center justify-center text-xs font-medium text-muted-foreground"
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>

              <div className="h-8 w-px bg-border hidden sm:block" />

              <div className="flex items-center gap-6">
                {["Brand", "Studio", "Agency", "Digital"].map((name) => (
                  <span key={name} className="text-sm font-medium text-muted-foreground">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Hero Image Placeholder */}
        <div className="animate-fade-up delay-700 mt-16 max-w-5xl mx-auto">
          <div className="glass-card rounded-2xl p-2 shadow-soft">
            <div className="bg-gradient-to-br from-muted/50 to-accent/30 rounded-xl aspect-[16/9] flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-foreground/5 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground font-medium">Your Digital Transformation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;