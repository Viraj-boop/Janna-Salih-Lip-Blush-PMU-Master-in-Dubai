import { useState } from "react";
import lipsImage from "@/assets/lips-before-after.jpg";
import browsImage from "@/assets/brows-before-after.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const categories = ["All", "Lips", "Brows", "Scalp"];

const transformations = [
  { id: 1, category: "Lips", title: "Lip Blush — Natural Rose", image: lipsImage, description: "Subtle enhancement with natural rose pigment" },
  { id: 2, category: "Brows", title: "Powder Brows — Soft Arch", image: browsImage, description: "Perfectly shaped powder brows" },
  { id: 3, category: "Lips", title: "Lip Blush — Berry Tone", image: lipsImage, description: "Rich berry tone lip blush transformation" },
  { id: 4, category: "Brows", title: "Microblading — Hair Strokes", image: browsImage, description: "Natural hair-stroke microblading" },
  { id: 5, category: "Lips", title: "Lip Blush — Nude Pink", image: lipsImage, description: "Elegant nude pink enhancement" },
  { id: 6, category: "Brows", title: "Combo Brows — Full Definition", image: browsImage, description: "Combination technique for full brows" },
];

const TransformationGallery = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const { ref, isVisible } = useScrollAnimation();

  const filtered = activeFilter === "All"
    ? transformations
    : transformations.filter((t) => t.category === activeFilter);

  return (
    <section id="results" className="py-24 md:py-32 bg-gradient-dark">
      <div className="container mx-auto px-6" ref={ref}>
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="font-sans text-xs tracking-[0.35em] uppercase text-primary mb-4">
            Transformations
          </p>
          <h2 className="font-serif text-3xl md:text-5xl mb-4">
            Stunning <span className="text-gradient-gold">Results</span>
          </h2>
          <p className="font-sans text-muted-foreground max-w-md mx-auto">
            Every face tells a story. See the artistry behind each transformation.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-6 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`font-sans text-xs tracking-widest uppercase pb-2 border-b-2 transition-all duration-300 ${
                activeFilter === cat
                  ? "text-primary border-primary"
                  : "text-muted-foreground border-transparent hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, index) => (
            <div
              key={item.id}
              className={`group relative overflow-hidden bg-card transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <div>
                  <p className="font-sans text-xs tracking-widest uppercase text-primary mb-1">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-lg">{item.title}</h3>
                  <p className="font-sans text-sm text-muted-foreground mt-1">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TransformationGallery;
