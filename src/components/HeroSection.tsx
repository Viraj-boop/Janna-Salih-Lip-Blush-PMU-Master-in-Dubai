import heroImage from "@/assets/hero-beauty.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury permanent makeup artistry by Janna Salih"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-32">
        <div className="max-w-3xl">
          <p className="font-sans text-xs tracking-[0.35em] uppercase text-primary mb-6 animate-fade-up opacity-0 delay-100">
            Dubai's Premier PMU Artist & Trainer
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl leading-[1.1] mb-6 animate-fade-up opacity-0 delay-200">
            Award-Winning
            <br />
            <span className="text-gradient-gold">Lip Blush & PMU</span>
            <br />
            Master in Dubai
          </h1>

          <p className="font-sans text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed animate-fade-up opacity-0 delay-300">
            International Trainer · Competition Judge · Global Expert.
            Transforming beauty with precision artistry and world-class technique.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up opacity-0 delay-400">
            <a
              href="#contact"
              className="px-8 py-4 bg-gradient-gold text-primary-foreground font-sans text-sm font-medium tracking-widest uppercase text-center transition-all duration-300 hover:opacity-90 hover:shadow-[0_0_30px_hsl(37_40%_60%/0.3)]"
            >
              Book Consultation
            </a>
            <a
              href="#results"
              className="px-8 py-4 border border-primary/40 text-primary font-sans text-sm font-medium tracking-widest uppercase text-center transition-all duration-300 hover:bg-primary/10"
            >
              View Results
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 flex gap-12 animate-fade-up opacity-0 delay-500">
            {[
              { value: "2000+", label: "Clients" },
              { value: "1st", label: "Place UAE" },
              { value: "10+", label: "Years" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-2xl md:text-3xl text-gradient-gold">{stat.value}</p>
                <p className="font-sans text-xs tracking-widest uppercase text-muted-foreground mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-[1px] h-16 bg-gradient-to-b from-primary/60 to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
