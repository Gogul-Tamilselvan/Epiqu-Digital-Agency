import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useInView } from "@/hooks/useInView";

const partners = [
  { name: "GoDaddy", color: "#00a4a6" },
  { name: "hotjar", color: "#fd3a5c" },
  { name: "Tripadvisor", color: "#34e0a1" },
  { name: "Google Fonts", color: "#4285f4" },
];

const TrustedBy = () => {
  const { ref, isInView } = useInView({ threshold: 0.3 });

  return (
    <section className="relative py-12 md:py-16 overflow-hidden">
      {/* Removed old opaque background to show global glassy effect */}
      <div className="absolute inset-0" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div 
            ref={ref as React.RefObject<HTMLDivElement>}
            className={`bg-black/30 backdrop-blur-xl rounded-2xl p-6 md:p-8 shadow-2xl border border-white/10 transition-all duration-700 ${
              isInView ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
            }`}
          >
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
              {/* Left - Client Card */}
              <Link 
                to="/our-clients"
                className={`flex items-center gap-4 border border-white/10 rounded-xl p-4 md:p-5 bg-black/40 min-w-[220px] hover:bg-black/60 transition-all duration-300 hover:scale-[1.02] cursor-pointer shadow-lg ${
                  isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: isInView ? '200ms' : '0ms' }}
              >
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-display font-semibold text-white">
                    10+ Clients
                  </h3>
                  <p className="text-sm text-zinc-400 mt-1">
                    Don't just take our word<br />for it see your self
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-zinc-400" />
              </Link>

              {/* Right - Partner Logos */}
              <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-8 md:gap-12 flex-1">
                {partners.map((partner, index) => (
                  <div
                    key={partner.name}
                    className={`flex items-center gap-2 group cursor-pointer hover:scale-110 transition-all duration-500 ${
                      isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
                    style={{ transitionDelay: isInView ? `${(index + 2) * 150}ms` : '0ms' }}
                  >
                    {partner.name === "GoDaddy" && (
                      <>
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill={partner.color}>
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                        </svg>
                        <span className="text-lg font-semibold" style={{ color: partner.color }}>
                          GoDaddy
                        </span>
                      </>
                    )}
                    {partner.name === "hotjar" && (
                      <>
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill={partner.color}>
                          <path d="M12 2l3 6 6.5 1-4.7 4.6 1.1 6.4-5.9-3.1-5.9 3.1 1.1-6.4L2.5 9l6.5-1z"/>
                        </svg>
                        <span className="text-lg font-semibold" style={{ color: partner.color }}>
                          hotjar
                        </span>
                      </>
                    )}
                    {partner.name === "Tripadvisor" && (
                      <>
                        <svg className="w-6 h-6" viewBox="0 0 24 24">
                          <circle cx="8" cy="12" r="3" fill="#34e0a1"/>
                          <circle cx="16" cy="12" r="3" fill="#34e0a1"/>
                          <circle cx="8" cy="12" r="1.5" fill="#000"/>
                          <circle cx="16" cy="12" r="1.5" fill="#000"/>
                        </svg>
                        <span className="text-lg font-semibold text-white">
                          Tripadvisor
                        </span>
                      </>
                    )}
                    {partner.name === "Google Fonts" && (
                      <>
                        <svg className="w-6 h-6" viewBox="0 0 24 24">
                          <circle cx="8" cy="8" r="4" fill="#ea4335"/>
                          <circle cx="16" cy="8" r="4" fill="#4285f4"/>
                          <circle cx="12" cy="16" r="4" fill="#34a853"/>
                        </svg>
                        <span className="text-lg font-semibold">
                          <span style={{ color: "#4285f4" }}>Google</span>
                          <span className="text-white"> Fonts</span>
                        </span>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
