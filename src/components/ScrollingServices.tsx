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
      <div className="relative -rotate-2 mb-4">
        <div className="bg-white/5 backdrop-blur-md py-8 overflow-hidden border-y border-white/10 shadow-xl">
          <div className="animate-scroll-left flex whitespace-nowrap">
            {[...servicesRow1, ...servicesRow1, ...servicesRow1, ...servicesRow1].map((service, index) => (
              <div key={index} className="flex items-center gap-6 px-8">
                <Sparkles className="w-6 h-6 text-[#4d8bff]" />
                <span className="text-xl md:text-2xl font-display font-bold text-white uppercase tracking-wider">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative rotate-2 -mt-4">
        <div className="bg-white/5 backdrop-blur-md py-8 overflow-hidden border-y border-white/10 shadow-xl">
          <div className="animate-scroll-right flex whitespace-nowrap">
            {[...servicesRow2, ...servicesRow2, ...servicesRow2, ...servicesRow2].map((service, index) => (
              <div key={index} className="flex items-center gap-6 px-8">
                <Sparkles className="w-6 h-6 text-[#4d8bff]" />
                <span className="text-xl md:text-2xl font-display font-bold text-white uppercase tracking-wider">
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
