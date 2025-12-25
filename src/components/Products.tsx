import { useInView } from "@/hooks/useInView";
import { ExternalLink, Sparkles } from "lucide-react";

const products = [
  {
    name: "BrandKit Pro",
    description: "Complete branding toolkit for startups",
    tag: "Branding",
  },
  {
    name: "SocialPulse",
    description: "AI-powered social media scheduler",
    tag: "Marketing",
  },
  {
    name: "WebFlow Studio",
    description: "No-code website builder",
    tag: "Development",
  },
];

const Products = () => {
  const { ref: sectionRef, isInView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={sectionRef} className="py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div
          className={`text-center mb-10 transition-all duration-700 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/40 bg-card/30 backdrop-blur-sm mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Try Our Products</span>
          </div>
          <h2 className="font-outfit text-3xl md:text-4xl font-bold text-foreground">
            Tools We've Built
          </h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {products.map((product, index) => (
            <div
              key={product.name}
              className={`group relative p-5 rounded-xl border border-border/30 bg-card/20 backdrop-blur-sm 
                hover:bg-card/40 hover:border-border/50 transition-all duration-300 cursor-pointer
                ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: isInView ? `${(index + 1) * 100}ms` : "0ms" }}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                  {product.tag}
                </span>
                <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="font-outfit text-lg font-semibold text-foreground mb-1">
                {product.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {product.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
