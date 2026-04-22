import academyImage from "@/assets/academy.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const courses = [
  {
    title: "Lip Blush Masterclass",
    duration: "5 Days",
    level: "Advanced",
    price: "AED 12,000",
    description: "Master the art of lip blush with Janna's signature technique. Includes live model practice.",
  },
  {
    title: "Powder Brows Intensive",
    duration: "4 Days",
    level: "Intermediate",
    price: "AED 10,000",
    description: "Learn precision powder brow techniques from design to execution.",
  },
  {
    title: "PMU Business Blueprint",
    duration: "2 Days",
    level: "All Levels",
    price: "AED 5,000",
    description: "Build a premium PMU brand. Marketing, pricing, and client acquisition strategies.",
  },
];

const AcademySection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="academy" className="py-24 md:py-32 bg-gradient-dark">
      <div className="container mx-auto px-6" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="font-sans text-xs tracking-[0.35em] uppercase text-primary mb-4">
              Janna Salih Academy
            </p>
            <h2 className="font-serif text-3xl md:text-5xl mb-6">
              Train with a <span className="text-gradient-gold">World-Class</span> Master
            </h2>
            <p className="font-sans text-muted-foreground leading-relaxed mb-8">
              Learn the techniques that have won international competitions and built a premium clientele.
              Janna's academy combines artistry with business mastery, producing graduates who
              launch thriving PMU careers worldwide.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: "500+", label: "Graduates" },
                { value: "15+", label: "Countries" },
                { value: "100%", label: "Certification" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-serif text-2xl text-gradient-gold">{stat.value}</p>
                  <p className="font-sans text-[10px] tracking-widest uppercase text-muted-foreground mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="relative">
              <img
                src={academyImage}
                alt="Janna Salih PMU Academy training"
                className="w-full aspect-[4/3] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 border border-primary/20" />
            </div>
          </div>
        </div>

        {/* Course cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <div
              key={course.title}
              className={`p-8 border border-border bg-card/50 hover:border-primary/40 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 border border-primary/30 text-primary text-[10px] font-sans tracking-widest uppercase">
                  {course.level}
                </span>
                <span className="text-[10px] font-sans tracking-widest uppercase text-muted-foreground">
                  {course.duration}
                </span>
              </div>
              <h3 className="font-serif text-xl mb-2">{course.title}</h3>
              <p className="font-sans text-sm text-muted-foreground mb-4 leading-relaxed">
                {course.description}
              </p>
              <p className="text-gradient-gold font-serif text-xl mb-6">{course.price}</p>
              <a
                href="#contact"
                className="block text-center py-3 border border-primary/30 text-primary text-sm font-sans font-medium tracking-widest uppercase hover:bg-primary/10 transition-all duration-300"
              >
                Enquire Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AcademySection;
