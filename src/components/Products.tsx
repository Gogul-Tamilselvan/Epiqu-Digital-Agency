import { useInView } from "@/hooks/useInView";
import { ArrowUpRight, Palette, Megaphone, Code } from "lucide-react";

const products = [
  {
    name: "BrandKit Pro",
    description: "Complete branding toolkit for startups",
    icon: Palette,
  },
  {
    name: "SocialPulse",
    description: "AI-powered social media scheduler",
    icon: Megaphone,
  },
  {
    name: "WebFlow Studio",
    description: "No-code website builder",
    icon: Code,
  },
];

const Products = () => {
  const { ref: sectionRef, isInView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={sectionRef} className="py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-outfit text-3xl md:text-4xl font-bold text-foreground">
            Try Our Products
          </h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <div
                key={product.name}
                className={`group relative overflow-hidden rounded-2xl border border-border/20 bg-gradient-to-br from-card/40 to-card/10 backdrop-blur-md p-6
                  hover:border-primary/40 hover:from-card/60 hover:to-primary/5 transition-all duration-500 cursor-pointer
                  ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: isInView ? `${(index + 1) * 100}ms` : "0ms" }}
              >
                {/* Glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-transparent to-primary/10 blur-xl" />
                </div>

                {/* Icon */}
                <div className="relative mb-4 w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                  <Icon className="w-6 h-6 text-primary" />
                </div>

                {/* Content */}
                <div className="relative">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-outfit text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                      {product.name}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                </div>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;
