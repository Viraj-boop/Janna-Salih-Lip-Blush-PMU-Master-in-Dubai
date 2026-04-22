import { Instagram, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-16 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-serif text-2xl text-gradient-gold mb-4">JANNA SALIH</h3>
            <p className="font-sans text-sm text-muted-foreground leading-relaxed max-w-sm">
              Award-winning permanent makeup artist and international trainer based in Dubai.
              Elevating beauty through precision artistry.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com/permanent_brows_lips_dubai"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={16} />
              </a>
              <a
                href="mailto:info@jannasalih.com"
                className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans text-xs tracking-widest uppercase text-primary mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {["Results", "Services", "Academy", "About", "Reviews", "Contact"].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-xs tracking-widest uppercase text-primary mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-primary mt-1 flex-shrink-0" />
                <span className="font-sans text-sm text-muted-foreground">
                  Business Bay, Dubai, UAE
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-primary flex-shrink-0" />
                <span className="font-sans text-sm text-muted-foreground">+971 XX XXX XXXX</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-primary flex-shrink-0" />
                <span className="font-sans text-sm text-muted-foreground">info@jannasalih.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-muted-foreground">
            © {new Date().getFullYear()} Janna Salih. All rights reserved.
          </p>
          <p className="font-sans text-xs text-muted-foreground">
            Permanent Makeup · Lip Blush Dubai · Brows Dubai
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
