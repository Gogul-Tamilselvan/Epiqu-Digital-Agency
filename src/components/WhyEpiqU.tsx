import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const reasons = [
  {
    title: "Tailored Solutions",
    description: "Every strategy is custom-built for your unique goals and challenges.",
  },
  {
    title: "Proven Results",
    description: "Track record of delivering measurable growth across industries.",
  },
  {
    title: "Dedicated Partnership",
    description: "We work as an extension of your team, invested in your success.",
  },
  {
    title: "Full-Stack Expertise",
    description: "From strategy to execution, we handle every aspect of digital.",
  },
];

const stats = [
  { value: "98%", label: "Client Satisfaction" },
  { value: "150+", label: "Projects Delivered" },
  { value: "5x", label: "Average ROI" },
  { value: "24/7", label: "Support Available" },
];

const WhyEpiqU = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section ref={sectionRef} id="about" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="absolute inset-0 bg-gradient-radial opacity-40" />
      <div className="absolute inset-0 noise-overlay" />

      {/* Parallax elements */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-gradient-to-br from-muted/15 to-transparent blur-3xl"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full bg-gradient-to-br from-muted/10 to-transparent blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4">
                Why Choose Us
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight mb-6">
                Built different, delivers better
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We don't believe in one-size-fits-all solutions. Every project receives our complete attention, combining creative excellence with strategic precision.
              </p>

              <div className="space-y-4 mb-8">
                {reasons.map((reason, index) => (
                  <motion.div
                    key={reason.title}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-foreground flex items-center justify-center mt-0.5">
                      <Check className="w-3.5 h-3.5 text-background" />
                    </div>
                    <div>
                      <h4 className="font-display font-medium text-foreground mb-1">{reason.title}</h4>
                      <p className="text-sm text-muted-foreground">{reason.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Button variant="default" size="lg">
                Start Your Journey
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>

            {/* Right Content - Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`glass-card rounded-2xl p-8 text-center ${index % 2 === 1 ? "mt-8" : ""}`}
                >
                  <div className="text-5xl font-display font-bold text-foreground mb-2">{stat.value}</div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyEpiqU;
