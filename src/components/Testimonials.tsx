import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart",
    avatar: "SJ",
    rating: 5,
    text: "EpiqU transformed our digital presence completely. Our leads increased by 300% within just 3 months. Highly recommend their team!",
  },
  {
    name: "Michael Chen",
    role: "Marketing Director, GrowthCo",
    avatar: "MC",
    rating: 5,
    text: "The best digital marketing agency we've worked with. Their strategic approach and attention to detail is unmatched.",
  },
  {
    name: "Emily Rodriguez",
    role: "Founder, StyleHub",
    avatar: "ER",
    rating: 5,
    text: "From branding to social media, they handled everything flawlessly. Our brand recognition has skyrocketed since partnering with them.",
  },
  {
    name: "David Park",
    role: "CTO, InnovateTech",
    avatar: "DP",
    rating: 5,
    text: "Their web development team built us a stunning website that converts. The ROI has been incredible.",
  },
  {
    name: "Lisa Thompson",
    role: "Owner, Boutique Bliss",
    avatar: "LT",
    rating: 5,
    text: "The influencer marketing campaign they ran exceeded all expectations. Authentic partnerships that drove real results.",
  },
  {
    name: "James Wilson",
    role: "VP Sales, CloudSync",
    avatar: "JW",
    rating: 5,
    text: "Professional, creative, and results-driven. EpiqU is now our go-to partner for all digital initiatives.",
  },
];

const Testimonials = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-gradient-subtle" />
      <div className="absolute inset-0 noise-overlay" />

      {/* Parallax elements */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-1/4 left-0 w-80 h-80 rounded-full bg-gradient-to-br from-muted/15 to-transparent blur-3xl"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-gradient-to-br from-muted/10 to-transparent blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-medium text-foreground tracking-tight mb-4">
            What our clients say
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group glass-card rounded-2xl p-6 hover:bg-secondary/50 transition-all duration-300 ${
                index === 0 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-muted-foreground/30 mb-4" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground/90 leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-muted to-secondary flex items-center justify-center text-sm font-medium text-foreground">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-medium text-foreground text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
