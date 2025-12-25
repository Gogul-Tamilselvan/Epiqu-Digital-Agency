import { Sparkles } from "lucide-react";

const servicesRow1 = [
  "Digital Marketing",
  "Branding",
  "Web Development",
  "Video Production",
  "UGC Creation",
  "Paid Advertising",
  "Logo Design",
  "Custom Solutions",
];

const servicesRow2 = [
  "Social Media",
  "Influencer Marketing",
  "Video Editing",
  "Content Writing",
  "Resume Services",
  "Business Consultation",
  "SEO Strategy",
  "Video Shooting",
];

const ScrollingServices = () => {
  return (
    <section className="relative py-8 overflow-hidden">
      {/* First diagonal strip - scrolling left */}
      <div className="relative -rotate-2 mb-4">
        <div className="bg-foreground py-4 overflow-hidden">
          <div className="animate-scroll-left flex whitespace-nowrap">
            {[...servicesRow1, ...servicesRow1, ...servicesRow1, ...servicesRow1].map((service, index) => (
              <div key={index} className="flex items-center gap-4 px-6">
                <Sparkles className="w-4 h-4 text-background" />
                <span className="text-lg font-display font-semibold text-background uppercase tracking-wide">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second diagonal strip - scrolling right */}
      <div className="relative rotate-2 -mt-2">
        <div className="bg-foreground py-4 overflow-hidden">
          <div className="animate-scroll-right flex whitespace-nowrap">
            {[...servicesRow2, ...servicesRow2, ...servicesRow2, ...servicesRow2].map((service, index) => (
              <div key={index} className="flex items-center gap-4 px-6">
                <Sparkles className="w-4 h-4 text-background" />
                <span className="text-lg font-display font-semibold text-background uppercase tracking-wide">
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
