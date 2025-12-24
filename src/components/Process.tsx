import { MessageCircle, Lightbulb, Rocket, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Discovery",
    description: "We start by understanding your vision, goals, and challenges. Every great partnership begins with listening."
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Strategy",
    description: "We craft a tailored roadmap combining creativity and data-driven insights to achieve your objectives."
  },
  {
    number: "03",
    icon: Rocket,
    title: "Execution",
    description: "We bring the strategy to life with precision, keeping you informed at every step of the journey."
  },
  {
    number: "04",
    icon: CheckCircle,
    title: "Results",
    description: "We deliver measurable outcomes and continue to optimize for long-term success."
  }
];

const Process = () => {
  return (
    <section id="process" className="py-32 px-4 relative noise-overlay">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial-teal opacity-30" />
      
      <div className="container max-w-6xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm font-body text-primary uppercase tracking-widest mb-6">
            Case Study
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6">
            How We <span className="italic">Help?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
            End-to-end AI capabilities built for scale, quality, and performance.
          </p>
        </div>

        {/* Process steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div 
              key={step.number} 
              className="relative group"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-px bg-gradient-to-r from-border to-transparent z-0" />
              )}
              
              <div className="relative p-6 rounded-2xl glass-card hover:border-primary/30 transition-all duration-500 group-hover:-translate-y-1">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <step.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <span className="text-3xl font-display font-bold text-primary/20 group-hover:text-primary/40 transition-colors">
                    {step.number}
                  </span>
                </div>
                
                <h3 className="text-xl font-display font-semibold mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
