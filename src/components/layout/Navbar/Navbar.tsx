import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuickQuoteDialog } from "@/components/common/QuickQuoteDialog";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Destinations", href: "/destinations" },
  { name: "Why Us", href: "/why-us" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-elegant py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex flex-col">
            <span className={cn(
              "font-display text-2xl font-bold tracking-tight transition-colors",
              isScrolled ? "text-secondary" : "text-white"
            )}>
              Destin<span className="text-primary">O</span>Planners
            </span>
            <span className={cn(
              "text-xs tracking-[0.3em] uppercase transition-colors",
              isScrolled ? "text-muted-foreground" : "text-white/80"
            )}>
              Events and Tourism
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                "text-sm font-medium transition-colors gold-underline",
                isScrolled
                  ? location.pathname === link.href
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                  : location.pathname === link.href
                    ? "text-primary"
                    : "text-white hover:text-primary"
              )}
            >
              {link.name}
            </Link>
          ))}
          <QuickQuoteDialog>
            <Button variant={isScrolled ? "gold" : "default"} size="sm" className={!isScrolled ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg hover:shadow-xl" : ""}>
              Get Quote
            </Button>
          </QuickQuoteDialog>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className={cn("h-6 w-6", isScrolled ? "text-foreground" : "text-slate-800")} />
          ) : (
            <Menu className={cn("h-6 w-6", isScrolled ? "text-foreground" : "text-slate-800")} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 mx-4 mt-2 bg-primary rounded-lg shadow-lg animate-fade-in">
          <nav className="px-6 py-6 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-base font-medium py-3 border-b border-white/20 transition-colors block",
                  location.pathname === link.href
                    ? "text-white"
                    : "text-white/80 hover:text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-4">
              <QuickQuoteDialog>
                <Button variant="secondary" className="w-full bg-white text-primary hover:bg-white/90 hover:scale-[1.03] active:scale-[0.98]">
                  Get Quote
                </Button>
              </QuickQuoteDialog>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
