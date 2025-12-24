import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const partners = [
  { name: "GoDaddy", color: "#00a4a6" },
  { name: "hotjar", color: "#fd3a5c" },
  { name: "Tripadvisor", color: "#34e0a1" },
  { name: "Google Fonts", color: "#4285f4" },
];

const TrustedBy = () => {
  return (
    <section className="relative py-12 md:py-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-muted/30" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
              {/* Left - Client Card */}
              <div className="flex items-center gap-4 border border-border rounded-xl p-4 md:p-5 bg-background min-w-[220px]">
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-display font-semibold text-primary">
                    500+ Clients
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Don't just take our word<br />for it see your self
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-foreground" />
              </div>

              {/* Right - Partner Logos */}
              <div className="flex flex-wrap md:flex-nowrap items-center justify-center gap-8 md:gap-12 flex-1">
                {partners.map((partner, index) => (
                  <motion.div
                    key={partner.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center gap-2 group cursor-pointer"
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
                        <span className="text-lg font-semibold text-foreground">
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
                          <span className="text-foreground"> Fonts</span>
                        </span>
                      </>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustedBy;
