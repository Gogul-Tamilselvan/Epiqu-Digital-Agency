import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const partners = [
  { name: "Google", color: true },
  { name: "Meta", color: false },
  { name: "Amazon", color: false },
  { name: "Microsoft", color: false },
  { name: "Shopify", color: false },
  { name: "Stripe", color: false },
  { name: "Figma", color: false },
  { name: "Notion", color: false },
  { name: "Slack", color: false },
  { name: "Hubspot", color: false },
  { name: "Mailchimp", color: false },
  { name: "Canva", color: false },
];

const TrustedBy = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section ref={sectionRef} id="partners" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 noise-overlay" />

      {/* Parallax element */}
      <motion.div
        style={{ y }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-gradient-radial opacity-20 blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          <div className="glass-card rounded-2xl p-8 md:p-12">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
              {/* Left - Title */}
              <div className="lg:w-1/4 lg:border-r lg:border-border/50 lg:pr-8">
                <h2 className="text-3xl md:text-4xl font-display font-medium text-foreground tracking-tight">
                  Trusted by our customers & partners
                </h2>
              </div>

              {/* Right - Logo Grid */}
              <div className="lg:w-3/4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                  {partners.map((partner, index) => (
                    <motion.div
                      key={partner.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      className="flex items-center justify-center py-4 group"
                    >
                      <div className="text-lg md:text-xl font-display font-semibold text-muted-foreground group-hover:text-foreground transition-colors cursor-default">
                        {partner.name === "Google" ? (
                          <span>
                            <span className="text-blue-500">G</span>
                            <span className="text-red-500">o</span>
                            <span className="text-yellow-500">o</span>
                            <span className="text-blue-500">g</span>
                            <span className="text-green-500">l</span>
                            <span className="text-red-500">e</span>
                          </span>
                        ) : (
                          partner.name
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustedBy;
