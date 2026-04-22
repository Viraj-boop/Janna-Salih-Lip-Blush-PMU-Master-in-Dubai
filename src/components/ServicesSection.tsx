import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services = [
  {
    title: "Lip Blush",
    price: "From AED 2,500",
    description: "Achieve naturally flushed, defined lips with our signature lip blush technique. Perfect color, shape, and symmetry.",
    features: ["Custom color matching", "Natural gradient effect", "2-hour session", "Touch-up included"],
  },
  {
    title: "Powder Brows",
    price: "From AED 2,200",
    description: "Soft, powdered finish that mimics the look of perfectly applied makeup. Ideal for all skin types.",
    features: ["Shape consultation", "Pixel-perfect symmetry", "Long-lasting results", "Touch-up included"],
    featured: true,
  },
  {
    title: "Microblading",
    price: "From AED 2,000",
    description: "Ultra-fine hair strokes for incredibly natural-looking brows. Artistry meets precision.",
    features: ["Hair-stroke technique", "Natural results", "Brow mapping", "Touch-up included"],
  },
  {
    title: "Scalp Micropigmentation",
    price: "From AED 3,000",
    description: "Advanced scalp treatment creating the illusion of fuller hair density and defined hairlines.",
    features: ["Density restoration", "Hairline design", "Multiple sessions", "Consultation included"],
  },
];

const ServicesSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-24 md:py-32">
      <div className="container mx-auto px-6" ref={ref}>
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="font-sans text-xs tracking-[0.35em] uppercase text-primary mb-4">
            Services & Pricing
          </p>
          <h2 className="font-serif text-3xl md:text-5xl mb-4">
            Premium <span className="text-gradient-gold">Treatments</span>
          </h2>
          <p className="font-sans text-muted-foreground max-w-md mx-auto">
            World-class permanent makeup services tailored to your unique beauty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`relative p-8 border transition-all duration-700 group hover:border-primary/40 ${
                service.featured ? "border-primary/30 bg-card" : "border-border bg-card/50"
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {service.featured && (
                <span className="absolute -top-3 left-6 px-4 py-1 bg-gradient-gold text-primary-foreground text-[10px] font-sans font-medium tracking-widest uppercase">
                  Most Popular
                </span>
              )}

              <h3 className="font-serif text-xl mb-2">{service.title}</h3>
              <p className="text-gradient-gold font-serif text-2xl mb-4">{service.price}</p>
              <p className="font-sans text-sm text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-3 mb-8">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm font-sans text-muted-foreground">
                    <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center py-3 text-sm font-sans font-medium tracking-widest uppercase transition-all duration-300 ${
                  service.featured
                    ? "bg-gradient-gold text-primary-foreground hover:opacity-90"
                    : "border border-primary/30 text-primary hover:bg-primary/10"
                }`}
              >
                Book Now
              </a>
            </div>
          ))}
        </div>

        <p className="text-center mt-8 font-sans text-xs text-muted-foreground tracking-wider">
          Limited to 8 clients per week · Consultations required for all services
        </p>
      </div>
    </section>
  );
};

export default ServicesSection;
