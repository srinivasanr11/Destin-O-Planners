import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  ArrowUp,
} from "lucide-react";

// Custom X (formerly Twitter) icon
const XIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const footerLinks = {
  services: [
    { name: "Destination Weddings", href: "/services" },
    { name: "Tourism Packages", href: "/services" },
    { name: "Private Celebrations", href: "/services" },
    { name: "Birthday Parties", href: "/services" },
    { name: "Cultural Events", href: "/services" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Why Choose Us", href: "/why-us" },
    { name: "Destinations", href: "/destinations" },
    { name: "Contact", href: "/contact" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/destino.planners", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/destino_planners/", label: "Instagram" },
  { icon: XIcon, href: "https://x.com/destinoplanners/", label: "X" },
  { icon: Linkedin, href: "https://www.linkedin.com/company/destino-planners/", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-14 lg:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-2 md:col-span-1 space-y-5">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Destin<span className="text-primary">O</span>Planners
              </h3>
              <p className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-white/50 mt-1">
                Events and Tourism
              </p>
            </div>
            <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
              Creating unforgettable events and seamless tourism
              experiences for discerning clients worldwide.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/8 flex items-center justify-center hover:bg-primary transition-all duration-300"
                >
                  <social.icon className="h-4 w-4 text-white/70 group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-base sm:text-lg font-semibold text-white mb-4 sm:mb-5">
              Our Services
            </h4>
            <ul className="space-y-2.5 sm:space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/55 hover:text-primary transition-colors text-xs sm:text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display text-base sm:text-lg font-semibold text-white mb-4 sm:mb-5">Company</h4>
            <ul className="space-y-2.5 sm:space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-white/55 hover:text-primary transition-colors text-xs sm:text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 sm:col-span-1">
            <h4 className="font-display text-base sm:text-lg font-semibold text-white mb-4 sm:mb-5">
              Contact Us
            </h4>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-white/55 text-xs sm:text-sm">
                  Sulur
                  <br />
                  Coimbatore, Tamilnadu - 641402
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  <a
                    href="tel:+918056046266"
                    className="text-white/55 hover:text-primary transition-colors text-xs sm:text-sm"
                  >
                    +91 8056046266
                  </a>
                  <a
                    href="tel:+918870268694"
                    className="text-white/55 hover:text-primary transition-colors text-xs sm:text-sm"
                  >
                    +91 8870268694
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
                <a
                  href="mailto:destinoplanners26@gmail.com"
                  className="text-white/55 hover:text-primary transition-colors text-xs sm:text-sm break-all"
                >
                  destinoplanners26@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 py-5 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/45 text-xs sm:text-sm text-center sm:text-left">
              © {new Date().getFullYear()} DestinOPlanners. All rights reserved.
            </p>
            <div className="flex items-center gap-4 sm:gap-6">
              <Link
                to="/privacy-policy"
                className="text-white/45 hover:text-primary transition-colors text-xs sm:text-sm"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms-of-service"
                className="text-white/45 hover:text-primary transition-colors text-xs sm:text-sm"
              >
                Terms of Service
              </Link>
              <button
                onClick={scrollToTop}
                className="w-8 h-8 sm:w-9 sm:h-9 bg-primary rounded-full flex items-center justify-center hover:bg-primary/80 transition-all duration-300"
                aria-label="Scroll to top"
              >
                <ArrowUp className="h-4 w-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
