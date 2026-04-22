import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { toast } from "sonner";

const serviceOptions = [
  "Lip Blush",
  "Powder Brows",
  "Microblading",
  "Scalp Micropigmentation",
  "Academy Training",
  "Other",
];

const LeadCaptureSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Build WhatsApp message
    const waMessage = `Hi Janna, I'm ${formData.name}. I'm interested in ${formData.service}. ${formData.message}`;
    const waUrl = `https://wa.me/971XXXXXXXXX?text=${encodeURIComponent(waMessage)}`;
    window.open(waUrl, "_blank");
    toast.success("Redirecting to WhatsApp...", {
      description: "We'll respond within 24 hours.",
    });
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container mx-auto px-6" ref={ref}>
        <div className="max-w-2xl mx-auto">
          <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <p className="font-sans text-xs tracking-[0.35em] uppercase text-primary mb-4">
              Get in Touch
            </p>
            <h2 className="font-serif text-3xl md:text-5xl mb-4">
              Book Your <span className="text-gradient-gold">Consultation</span>
            </h2>
            <p className="font-sans text-muted-foreground">
              Limited availability — only 8 clients accepted per week.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className={`space-y-5 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Full Name"
                required
                maxLength={100}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-5 py-4 bg-card border border-border text-foreground font-sans text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
              />
              <input
                type="tel"
                placeholder="Phone / WhatsApp"
                required
                maxLength={20}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-5 py-4 bg-card border border-border text-foreground font-sans text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>

            <input
              type="email"
              placeholder="Email Address"
              required
              maxLength={255}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-5 py-4 bg-card border border-border text-foreground font-sans text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
            />

            <select
              required
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="w-full px-5 py-4 bg-card border border-border text-foreground font-sans text-sm focus:outline-none focus:border-primary/50 transition-colors appearance-none"
            >
              <option value="" disabled>Select Service</option>
              {serviceOptions.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            <textarea
              placeholder="Tell us about your goals..."
              rows={4}
              maxLength={1000}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-5 py-4 bg-card border border-border text-foreground font-sans text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"
            />

            <button
              type="submit"
              className="w-full py-4 bg-gradient-gold text-primary-foreground font-sans text-sm font-medium tracking-widest uppercase transition-all duration-300 hover:opacity-90 hover:shadow-[0_0_30px_hsl(37_40%_60%/0.3)]"
            >
              Submit & Connect on WhatsApp
            </button>

            <p className="text-center font-sans text-xs text-muted-foreground">
              By submitting, you agree to be contacted regarding your enquiry. We respect your privacy.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default LeadCaptureSection;
