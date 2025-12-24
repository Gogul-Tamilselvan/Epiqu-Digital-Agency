const brands = [
  "Radiyat",
  "Civen",
  "EARTH+",
  "CodeLab",
  "Kariko",
  "AUTODESK",
  "Unity",
  "GANNETT",
];

const TrustedBy = () => {
  return (
    <section className="py-16 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      
      <div className="container max-w-6xl mx-auto relative z-10">
        <p className="text-center text-sm text-muted-foreground font-body mb-8">
          Trusted by 30,000+ businesses for innovative design and growth
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {brands.map((brand) => (
            <span
              key={brand}
              className="text-lg font-display font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
