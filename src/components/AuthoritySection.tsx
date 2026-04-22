import awardImage from "@/assets/award.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Award, Shield, Star, Globe } from "lucide-react";

const credentials = [
  { icon: Award, title: "1st Place — UAE PMU Championship", description: "Recognized as the top permanent makeup artist in the UAE." },
  { icon: Star, title: "International Competition Judge", description: "Invited judge at global PMU competitions across Europe and Asia." },
  { icon: Globe, title: "Global Speaker & Educator", description: "Featured speaker at international beauty conferences and summits." },
  { icon: Shield, title: "Certified Master Trainer", description: "Internationally certified with multiple accreditations in PMU artistry." },
];

const AuthoritySection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="authority" className="py-24 md:py-32">
      <div className="container mx-auto px-6" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Award image */}
          <div className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <img
              src={awardImage}
              alt="Janna Salih PMU Award"
              className="w-full max-w-md mx-auto aspect-square object-cover"
              loading="lazy"
            />
            <div className="absolute -bottom-4 -right-4 w-full max-w-md mx-auto h-full border border-primary/20 -z-10" />
          </div>

          {/* Credentials */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="font-sans text-xs tracking-[0.35em] uppercase text-primary mb-4">
              Credentials & Awards
            </p>
            <h2 className="font-serif text-3xl md:text-5xl mb-6">
              Why Clients <span className="text-gradient-gold">Trust Janna</span>
            </h2>
            <p className="font-sans text-muted-foreground leading-relaxed mb-10">
              Over a decade of excellence in permanent makeup, recognized by industry leaders
              worldwide. Janna's commitment to artistry and precision sets the standard.
            </p>

            <div className="space-y-6">
              {credentials.map((cred, index) => (
                <div
                  key={cred.title}
                  className={`flex gap-5 p-5 border border-border hover:border-primary/30 transition-all duration-500 group`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center border border-primary/30 text-primary group-hover:bg-primary/10 transition-colors">
                    <cred.icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-serif text-base mb-1">{cred.title}</h3>
                    <p className="font-sans text-sm text-muted-foreground">{cred.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthoritySection;
