import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const Hero = () => {
  const serviceTags = [
    "Digital Marketing",
    "Branding",
    "Web Development",
    "Social Media",
    "Video Production",
    "UGC Creation",
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-32 pb-20 noise-overlay">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-glow" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gradient-radial-teal opacity-50" />
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Floating decorative element */}
      <div className="absolute top-1/2 right-[15%] hidden lg:block">
        <div className="relative">
          <div className="w-32 h-32 border border-primary/30 rounded-full flex items-center justify-center animate-spin-slow">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <defs>
                <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
              </defs>
              <text className="text-[8px] fill-muted-foreground uppercase tracking-[0.3em]">
                <textPath href="#circlePath">• Subscribe to view collections • Subscribe to view collections </textPath>
              </text>
            </svg>
            <Sparkles className="absolute w-6 h-6 text-primary" />
          </div>
        </div>
      </div>

      <div className="container relative z-10 max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] mb-8 animate-fade-up">
              <span className="italic">Smart Digital Agency</span>
              <br />
              <span className="text-muted-foreground">For Your Business</span>
              <br />
              <span className="text-gradient-teal">To Succeed</span>
            </h1>

            {/* Service tags */}
            <div className="flex flex-wrap gap-3 mb-10 animate-fade-up delay-200">
              {serviceTags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full border border-border/50 bg-secondary/30 text-sm font-body text-muted-foreground hover:border-primary/50 hover:text-foreground transition-all cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right content */}
          <div className="flex flex-col items-start lg:items-end gap-8 animate-fade-up delay-300">
            <p className="text-lg text-muted-foreground font-body leading-relaxed max-w-md lg:text-right">
              Agency that builds many amazing products to boost your business to the next level. We craft digital experiences that convert.
            </p>
            
            <Button variant="glass" size="lg" className="group">
              Get early access
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Bottom cards section */}
        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-up delay-400">
          {/* Partner card */}
          <div className="sm:col-span-2 p-6 rounded-2xl glass-card-teal text-primary-foreground">
            <div className="flex items-start justify-between mb-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
            </div>
            <h3 className="text-xl font-display font-semibold mb-2 text-primary-foreground">Global partners</h3>
            <p className="text-sm text-primary-foreground/70 font-body">
              Agency that builds many amazing products to boost your business to next level.
            </p>
          </div>

          {/* Stats card */}
          <div className="p-6 rounded-2xl glass-card-lavender text-primary-foreground">
            <div className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center mb-4">
              <div className="w-6 h-6 rounded-full border border-primary-foreground/40" />
            </div>
            <p className="text-4xl font-display font-bold mb-1 text-primary-foreground">50K</p>
            <p className="text-sm text-primary-foreground/70 font-body">263 Contributions in the last year</p>
          </div>

          {/* Projects card */}
          <div className="p-6 rounded-2xl glass-card text-foreground">
            <p className="text-4xl font-display font-bold mb-1 text-gradient-teal">500+</p>
            <p className="text-sm text-muted-foreground font-body">Total projects delivered worldwide</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
