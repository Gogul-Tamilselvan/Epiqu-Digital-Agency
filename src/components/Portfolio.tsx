import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "TechStart Rebrand",
    category: "Branding & Web",
    description: "Complete brand identity overhaul and website redesign for a leading tech startup.",
    metrics: "300% increase in leads",
    gradient: "from-blue-500/20 to-purple-500/20",
  },
  {
    title: "StyleHub Launch",
    category: "Social Media",
    description: "Full-scale social media campaign for fashion e-commerce platform launch.",
    metrics: "2M+ impressions",
    gradient: "from-pink-500/20 to-rose-500/20",
  },
  {
    title: "GrowthCo Campaign",
    category: "Digital Marketing",
    description: "Data-driven performance marketing campaign across multiple channels.",
    metrics: "5x ROI achieved",
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "InnovateTech Video",
    category: "Video Production",
    description: "Corporate video series showcasing product innovations and company culture.",
    metrics: "500K+ views",
    gradient: "from-orange-500/20 to-amber-500/20",
  },
  {
    title: "CloudSync Influencer",
    category: "Influencer Marketing",
    description: "Strategic influencer partnerships to drive B2B software adoption.",
    metrics: "150+ qualified leads",
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
  {
    title: "Boutique Bliss Ads",
    category: "Paid Advertising",
    description: "Meta and Google Ads campaigns for local retail expansion.",
    metrics: "400% ROAS",
    gradient: "from-violet-500/20 to-purple-500/20",
  },
];

const Portfolio = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section ref={sectionRef} id="work" className="relative py-24 md:py-32 overflow-hidden bg-foreground">
      {/* Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 grid-pattern" />
      </div>
      <div className="absolute inset-0 noise-overlay opacity-50" />

      {/* Parallax elements */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-20 right-10 w-72 h-72 rounded-full bg-white/5 blur-3xl"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-white/5 blur-3xl"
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
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/70 text-sm font-medium mb-4">
            Our Work
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-medium text-white tracking-tight mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-white/60">
            A showcase of our best work across various industries and services.
          </p>
        </motion.div>

        {/* Projects Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-500 hover:scale-[1.02] ${
                index === 0 || index === 3 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-50 group-hover:opacity-70 transition-opacity`} />
              
              {/* Glass card */}
              <div className="relative glass-card-dark rounded-2xl p-6 md:p-8 h-full min-h-[200px] flex flex-col justify-between border-white/10">
                {/* Top */}
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-xs font-medium text-white/60 uppercase tracking-wider">
                      {project.category}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                      <ArrowUpRight className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-display font-semibold text-white mb-2 group-hover:text-white/90 transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm text-white/60 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Bottom - Metrics */}
                <div className="mt-6 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-white/80">
                      {project.metrics}
                    </span>
                    <span className="text-xs text-white/40 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      View Case Study
                      <ExternalLink className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
