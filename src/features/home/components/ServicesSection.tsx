import { Link } from "react-router-dom";
import { Plane, Calendar, Heart, Building2, ArrowRight, PartyPopper, Baby, Home, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
import weddingImage from "@/assets/wedding-event.jpg";
import corporateImage from "@/assets/corporate-event.jpg";

const services = [
  {
    icon: Heart,
    title: "Destination Weddings",
    description: "Romantic celebrations in stunning venues worldwide, meticulously planned to perfection.",
    image: weddingImage,
  },
  {
    icon: Building2,
    title: "Corporate Events",
    description: "Professional conferences, seminars, product launches, team-building retreats, and award nights.",
    image: corporateImage,
  },
  {
    icon: Plane,
    title: "Tourism Packages",
    description: "Curated luxury travel experiences across Tamil Nadu, Kerala, and Karnataka's stunning destinations.",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&h=600&fit=crop", // Kerala backwaters
  },
  {
    icon: Calendar,
    title: "Private Celebrations",
    description: "Birthdays, anniversaries, and milestone events crafted with elegance and care.",
    image: "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=800&h=600&fit=crop", // Birthday celebration with cake and decorations
  },
  {
    icon: Baby,
    title: "Baby Showers",
    description: "Joyful celebrations welcoming new life with creative themes and memorable moments.",
    image: "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=800&h=600&fit=crop", // Baby shower decorations
  },
  {
    icon: Home,
    title: "Housewarming Events",
    description: "Beautiful ceremonies marking new beginnings in your dream home.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop", // Beautiful home interior celebration
  },
  {
    icon: PartyPopper,
    title: "Cultural Events",
    description: "Traditional ceremonies, festivals, and cultural celebrations with authentic touches.",
    image: "https://images.unsplash.com/photo-1514222709107-a180c68d72b4?w=800&h=600&fit=crop", // Indian cultural festival/celebration
  },
  {
    icon: Sparkles,
    title: "Luxury Experiences",
    description: "Exclusive VIP experiences, yacht parties, and bespoke celebration packages.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop", // Luxury yacht/premium experience
  },
];

export function ServicesSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className={cn(
          "text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-16 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <span className="inline-block px-4 py-1.5 bg-primary/10 rounded-full text-primary text-xs sm:text-sm font-semibold tracking-wide mb-4">
            What We Offer
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 leading-tight">
            Services for
            <span className="text-primary"> Every Occasion</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg px-4 sm:px-0 leading-relaxed">
            From exotic getaways to elegant celebrations, we deliver exceptional experiences 
            tailored to your unique vision and preferences.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={cn(
                "group relative bg-card rounded-xl sm:rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-lg hover:border-primary/30 transition-all duration-500 hover:-translate-y-1",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
              style={{ 
                transitionDelay: isVisible ? `${index * 60}ms` : "0ms"
              }}
            >
              <div className="relative h-56 sm:h-64 lg:h-72 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 lg:p-6">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary flex items-center justify-center">
                      <service.icon className="h-4 w-4 sm:h-5 sm:w-5 text-primary-foreground" />
                    </div>
                    <h3 className="font-display text-base sm:text-lg lg:text-xl font-semibold text-white">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-white/80 text-xs sm:text-sm line-clamp-2">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={cn(
          "text-center mt-10 sm:mt-12 lg:mt-14 transition-all duration-700 delay-300",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <Link
            to="/services"
            className="group relative inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm sm:text-base shadow-gold-glow hover:shadow-[0_8px_30px_hsla(37,75%,63%,0.5)] hover:scale-[1.05] hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 overflow-hidden btn-shine btn-ripple"
          >
            View All Services
            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
