import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Al-Maktoum",
    service: "Lip Blush",
    rating: 5,
    text: "Janna transformed my lips beautifully. The result is so natural — people think I was born with this lip color. Absolutely world-class artistry.",
  },
  {
    name: "Amira Hassan",
    service: "Powder Brows",
    rating: 5,
    text: "I traveled from London specifically for Janna. Her attention to detail is unmatched. My brows have never looked better — I wake up confident every day.",
  },
  {
    name: "Fatima Al-Rashid",
    service: "Microblading",
    rating: 5,
    text: "The most professional PMU experience I've ever had. Janna's studio is luxurious and her technique is flawless. Worth every dirham.",
  },
  {
    name: "Maria Petrova",
    service: "Academy Student",
    rating: 5,
    text: "Training with Janna changed my career. I went from beginner to fully booked within 3 months. Her teaching method is incredibly clear and supportive.",
  },
];

const TestimonialsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-gradient-dark">
      <div className="container mx-auto px-6" ref={ref}>
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="font-sans text-xs tracking-[0.35em] uppercase text-primary mb-4">
            Client Love
          </p>
          <h2 className="font-serif text-3xl md:text-5xl mb-4">
            What They <span className="text-gradient-gold">Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, index) => (
            <div
              key={t.name}
              className={`p-8 border border-border bg-card/50 hover:border-primary/20 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="font-sans text-sm text-foreground/90 leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <div>
                <p className="font-serif text-sm">{t.name}</p>
                <p className="font-sans text-xs text-muted-foreground tracking-wider uppercase mt-1">
                  {t.service}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
