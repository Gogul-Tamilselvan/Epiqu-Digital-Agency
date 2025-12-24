import { Sparkles } from "lucide-react";

const services = [
  "Digital Marketing",
  "Social Media",
  "Branding",
  "Web Development",
  "Video Production",
  "SEO Strategy",
  "Content Creation",
  "Influencer Marketing",
];

const ScrollingServices = () => {
  return (
    <section className="relative py-8 overflow-hidden">
      {/* First diagonal strip - scrolling left */}
      <div className="relative -rotate-2 mb-4">
        <div className="bg-primary py-4 overflow-hidden shadow-gold">
          <div className="animate-scroll-left flex whitespace-nowrap">
            {[...services, ...services, ...services, ...services].map((service, index) => (
              <div key={index} className="flex items-center gap-4 px-6">
                <Sparkles className="w-4 h-4 text-primary-foreground" />
                <span className="text-lg font-display font-semibold text-primary-foreground uppercase tracking-wide">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second diagonal strip - scrolling right */}
      <div className="relative rotate-2 -mt-2">
        <div className="bg-primary py-4 overflow-hidden shadow-gold">
          <div className="animate-scroll-right flex whitespace-nowrap">
            {[...services, ...services, ...services, ...services].map((service, index) => (
              <div key={index} className="flex items-center gap-4 px-6">
                <Sparkles className="w-4 h-4 text-primary-foreground" />
                <span className="text-lg font-display font-semibold text-primary-foreground uppercase tracking-wide">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollingServices;
