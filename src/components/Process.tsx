import { MessageCircle, Lightbulb, Rocket } from "lucide-react";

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
    description: "We bring the strategy to life with precision, keeping you informed and delivering measurable results."
  }
];

const Process = () => {
  return (
    <section id="process" className="py-24 px-4 bg-background relative">
      <div className="container max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <span className="inline-block text-sm font-body text-primary uppercase tracking-widest mb-4">
            How We Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6">
            Simple Process,
            <span className="text-gradient-gold"> Powerful Results</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-body">
            No complexity. No jargon. Just a clear path from where you are to where you want to be.
          </p>
        </div>

        {/* Process steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent hidden lg:block" />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative text-center">
                {/* Step number and icon */}
                <div className="relative inline-flex flex-col items-center mb-8">
                  <span className="text-6xl font-display font-bold text-primary/10 absolute -top-4 -left-4">
                    {step.number}
                  </span>
                  <div className="relative z-10 w-20 h-20 rounded-2xl bg-gradient-card border border-primary/20 flex items-center justify-center shadow-lg">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                </div>
                
                <h3 className="text-2xl font-display font-semibold mb-4">
                  {step.title}
                </h3>
                <p className="text-muted-foreground font-body leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
