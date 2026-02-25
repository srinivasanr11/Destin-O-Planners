import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";
const destinations = [
  {
    name: "Munnar, Kerala",
    category: "Hill Station Paradise",
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800&h=600&fit=crop",
  },
  {
    name: "Hampi, Karnataka",
    category: "Heritage & Culture",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800&h=600&fit=crop",
  },
  {
    name: "Ooty, Tamil Nadu",
    category: "Queen of Hill Stations",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&h=600&fit=crop",
  },
];

export function DestinationsSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 bg-muted">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className={cn(
          "flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-8 mb-10 sm:mb-12 lg:mb-16 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 bg-primary/10 rounded-full text-primary text-xs sm:text-sm font-semibold tracking-wide mb-4">
              Top Destinations
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4 leading-tight">
              Discover the World's
              <span className="text-primary"> Most Stunning Places</span>
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg leading-relaxed">
              Explore handpicked destinations that offer unparalleled beauty, 
              culture, and unforgettable experiences.
            </p>
          </div>
          <Link
            to="/destinations"
            className="group relative inline-flex items-center px-5 py-2.5 bg-primary/10 rounded-full text-primary font-semibold text-sm hover:bg-primary hover:text-white hover:scale-[1.05] hover:shadow-[0_8px_25px_hsla(37,75%,63%,0.4)] active:scale-[0.98] transition-all duration-300 overflow-hidden btn-shine"
          >
            Explore All
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {destinations.map((destination, index) => (
            <Link
              key={destination.name}
              to="/destinations"
              className={cn(
                "group relative h-64 sm:h-80 lg:h-[420px] rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
              style={{ 
                transitionDelay: isVisible ? `${index * 100}ms` : "0ms"
              }}
            >
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/30 to-transparent" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <span className="inline-block px-3 py-1 bg-primary rounded-full text-primary-foreground text-xs sm:text-sm font-medium mb-2">
                  {destination.category}
                </span>
                <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white">
                  {destination.name}
                </h3>
              </div>

              {/* Arrow indicator */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300 shadow-lg group-hover:shadow-[0_4px_20px_hsla(0,0%,100%,0.3)]">
                <ArrowRight className="h-5 w-5 text-primary transition-transform duration-300 group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
