import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useInView } from "@/hooks/useInView";
import { useState, useEffect } from "react";

const logoModules = import.meta.glob('@/assets/logo/*.{png,webp,jpg,jpeg,svg}', { eager: true });
const partners = Object.values(logoModules).map((mod: any) => mod.default);

const TrustedBy = () => {
  const { ref, isInView } = useInView({ threshold: 0.3 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 2500); // 2.5 seconds pause between slides
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (currentIndex === partners.length) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(0);
      }, 700); // Wait for transition duration
      return () => clearTimeout(timeout);
    } else if (currentIndex === 0 && !isTransitioning) {
      const timeout = setTimeout(() => {
        setIsTransitioning(true);
      }, 50);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, isTransitioning]);

  return (
    <section className="relative py-16 md:py-24 overflow-hidden border-t border-white/5 relative z-10">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#9CF08B]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto flex flex-col items-center">
          
          <div 
            ref={ref as React.RefObject<HTMLDivElement>}
            className={`text-center mb-12 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-[#9CF08B]/10 border border-[#9CF08B]/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#9CF08B] animate-pulse" />
              <span className="text-[11px] font-semibold tracking-wider text-[#9CF08B] uppercase">Trusted Partners</span>
            </div>
            <h2 className="text-2xl md:text-4xl font-display font-semibold text-white mb-4">
              Trusted by Ambitious Brands
            </h2>
            <p className="text-zinc-400 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
              Don’t just take our word for it — see the proof yourself. Join the brands that trust us to deliver extraordinary results.
            </p>
          </div>

          {/* Partner Logos Carousel Slider */}
          <div 
            className={`w-full relative mt-4 overflow-hidden mask-image-linear-gradient ${
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            } transition-all duration-700`}
            style={{ 
              transitionDelay: '200ms',
              maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'
            }}
          >
            <div 
              className={`flex items-center w-max ${isTransitioning ? 'transition-transform duration-700 ease-in-out' : ''}`}
              style={{ transform: `translateX(calc(-${currentIndex} * (100% / ${partners.length * 2})))` }}
            >
              {[...partners, ...partners].map((logoUrl, index) => (
                <div
                  key={`partner-${index}`}
                  className={`flex items-center justify-center shrink-0 w-[150px] md:w-[200px] h-24 px-4 group select-none`}
                >
                  <img 
                    src={logoUrl} 
                    alt="Client Logo" 
                    draggable={false}
                    onContextMenu={(e) => e.preventDefault()}
                    className="h-10 md:h-12 w-auto max-w-[120px] md:max-w-[160px] object-contain transition-all duration-500 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110" 
                  />
                </div>
              ))}
            </div>
          </div>

          {/* CTA Link below logos */}
          <div className={`mt-10 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '800ms' }}>
            <Link 
              to="/our-clients"
              className="group flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-[#9CF08B] transition-colors"
            >
              View all our case studies
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
