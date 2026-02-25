import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const destinations = [
  // Tamil Nadu
  {
    name: "Ooty, Tamil Nadu",
    category: "Mountain",
    description: "Queen of Hill Stations with tea gardens, botanical gardens, and scenic Nilgiri Mountain Railway.",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=500&h=350&fit=crop&q=80",
    featured: true,
  },
  {
    name: "Mahabalipuram, Tamil Nadu",
    category: "Cultural",
    description: "UNESCO World Heritage shore temples, ancient rock-cut monuments, and pristine beaches.",
    image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=500&h=350&fit=crop&q=80",
    featured: true,
  },
  {
    name: "Kodaikanal, Tamil Nadu",
    category: "Mountain",
    description: "Princess of Hill Stations with star-shaped lake, waterfalls, and misty pine forests.",
    image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?w=500&h=350&fit=crop&q=80",
    featured: false,
  },
  {
    name: "Rameswaram, Tamil Nadu",
    category: "Cultural",
    description: "Sacred pilgrimage town with Ramanathaswamy Temple and Pamban Bridge over the sea.",
    image: "https://images.unsplash.com/photo-1600100397608-e13c39e1d910?w=500&h=350&fit=crop&q=80",
    featured: false,
  },
  {
    name: "Madurai, Tamil Nadu",
    category: "Cultural",
    description: "Athens of the East with magnificent Meenakshi Temple and rich cultural heritage.",
    image: "https://images.unsplash.com/photo-1621427642826-e9e58a57bc8d?w=500&h=350&fit=crop&q=80",
    featured: false,
  },
  // Kerala
  {
    name: "Munnar, Kerala",
    category: "Mountain",
    description: "Lush tea plantations, rolling hills, and cool climate in the Western Ghats.",
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=500&h=350&fit=crop&q=80",
    featured: true,
  },
  {
    name: "Alleppey Backwaters, Kerala",
    category: "Beach & Island",
    description: "Serene houseboat cruises through palm-fringed waterways and traditional Kerala villages.",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=500&h=350&fit=crop&q=80",
    featured: true,
  },
  {
    name: "Thekkady, Kerala",
    category: "Adventure",
    description: "Periyar Wildlife Sanctuary with elephants, spice plantations, and bamboo rafting.",
    image: "https://images.unsplash.com/photo-1615551043360-33de8b5f410c?w=500&h=350&fit=crop&q=80",
    featured: false,
  },
  {
    name: "Kovalam Beach, Kerala",
    category: "Beach & Island",
    description: "Crescent-shaped beaches with lighthouse, Ayurvedic treatments, and fresh seafood.",
    image: "https://images.unsplash.com/photo-1590054463778-a6db0a2ea099?w=500&h=350&fit=crop&q=80",
    featured: false,
  },
  {
    name: "Wayanad, Kerala",
    category: "Adventure",
    description: "Misty hills, ancient caves, waterfalls, and wildlife sanctuaries in the Western Ghats.",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=500&h=350&fit=crop&q=80",
    featured: false,
  },
  // Karnataka
  {
    name: "Hampi, Karnataka",
    category: "Cultural",
    description: "UNESCO World Heritage Vijayanagara ruins with stunning boulder-strewn landscapes.",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=500&h=350&fit=crop&q=80",
    featured: true,
  },
  {
    name: "Coorg, Karnataka",
    category: "Mountain",
    description: "Scotland of India with coffee plantations, misty hills, and Kodava culture.",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=500&h=350&fit=crop&q=80",
    featured: true,
  },
  {
    name: "Mysore, Karnataka",
    category: "Cultural",
    description: "City of Palaces with magnificent Mysore Palace, Chamundi Hills, and royal heritage.",
    image: "https://images.unsplash.com/photo-1580581096469-8afb05e14e5e?w=500&h=350&fit=crop&q=80",
    featured: false,
  },
  {
    name: "Gokarna, Karnataka",
    category: "Beach & Island",
    description: "Pristine beaches, Om Beach, temple town vibes, and stunning coastal trails.",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=500&h=350&fit=crop&q=80",
    featured: false,
  },
  {
    name: "Chikmagalur, Karnataka",
    category: "Mountain",
    description: "Coffee country with Mullayanagiri peak, Bhadra Wildlife Sanctuary, and homestays.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=350&fit=crop&q=80",
    featured: false,
  },
];

const categories = ["All", "Beach & Island", "Mountain", "Cultural", "Adventure"];

const Destinations = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const filteredDestinations = activeCategory === "All" 
    ? destinations 
    : destinations.filter(d => d.category === activeCategory);

  const featuredDestinations = filteredDestinations.filter(d => d.featured);
  const otherDestinations = filteredDestinations.filter(d => !d.featured);

  return (
    <Layout>
      <Helmet>
        <title>Destinations - DestinOPlanners | Explore Amazing Places</title>
        <meta name="description" content="Explore stunning destinations across Tamil Nadu, Kerala, and Karnataka - Ooty, Munnar, Hampi, Coorg, Alleppey and more. Customized travel packages starting from ₹12,000." />
      </Helmet>

      {/* Hero */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-3 sm:px-4 py-1 bg-primary/20 rounded-full text-primary text-xs sm:text-sm font-medium tracking-wide mb-4 sm:mb-6">
              Destinations
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mb-4 sm:mb-6">
              Explore the World's
              <span className="text-primary"> Most Beautiful Places</span>
            </h1>
            <p className="text-secondary-foreground/70 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-2">
              From tropical paradises to cultural capitals, discover destinations that 
              inspire wonder and create lasting memories.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-4 sm:py-6 lg:py-8 bg-background border-b border-border sticky top-[72px] z-40">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-3 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300",
                  activeCategory === category
                    ? "bg-primary text-primary-foreground shadow-gold-glow"
                    : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          {featuredDestinations.length > 0 && (
            <>
              <div className="text-center mb-10 sm:mb-12 lg:mb-16">
                <span className="inline-block px-3 sm:px-4 py-1 bg-accent rounded-full text-primary text-xs sm:text-sm font-medium tracking-wide mb-3 sm:mb-4">
                  Featured
                </span>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
                  Top Destinations
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-12 sm:mb-14 lg:mb-16">
                {featuredDestinations.map((destination, index) => (
                  <div
                    key={destination.name}
                    className={cn(
                      "group relative h-[320px] sm:h-[400px] lg:h-[500px] rounded-xl sm:rounded-2xl overflow-hidden shadow-elegant hover:shadow-lg transition-all duration-500",
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    )}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <img
                      src={destination.image}
                      alt={destination.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 lg:p-8">
                      <div className="flex items-center gap-2 text-primary text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                        <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                        {destination.category}
                      </div>
                      <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-semibold text-secondary-foreground mb-1.5 sm:mb-2">
                        {destination.name}
                      </h3>
                      <p className="text-secondary-foreground/80 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-2">
                        {destination.description}
                      </p>
                      <Button variant="gold" size="sm" className="text-xs sm:text-sm" asChild>
                        <Link to="/contact">
                          Inquire Now
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* All Destinations */}
          {otherDestinations.length > 0 && (
            <>
              <div className="text-center mb-8 sm:mb-10 lg:mb-12">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                  More Destinations
                </h3>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                {otherDestinations.map((destination, index) => (
                  <div
                    key={destination.name}
                    className={cn(
                      "group bg-card rounded-xl sm:rounded-2xl overflow-hidden shadow-elegant hover:shadow-lg transition-all duration-300",
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    )}
                    style={{ transitionDelay: `${(featuredDestinations.length + index) * 100}ms` }}
                  >
                    <div className="relative h-36 sm:h-44 lg:h-48 overflow-hidden">
                      <img
                        src={destination.image}
                        alt={destination.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                    </div>
                    <div className="p-3 sm:p-4 lg:p-6">
                      <div className="flex items-center gap-1.5 sm:gap-2 text-primary text-xs sm:text-sm font-medium mb-1 sm:mb-2">
                        <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                        {destination.category}
                      </div>
                      <h3 className="font-display text-base sm:text-lg lg:text-xl font-semibold text-foreground mb-1 sm:mb-2">
                        {destination.name}
                      </h3>
                      <p className="text-muted-foreground text-xs sm:text-sm mb-2 sm:mb-3 lg:mb-4 line-clamp-2">
                        {destination.description}
                      </p>
                      <Link
                        to="/contact"
                        className="inline-flex items-center text-primary font-medium text-xs sm:text-sm hover:gap-2 transition-all duration-300"
                      >
                        Learn More
                        <ArrowRight className="ml-1 h-3 w-3 sm:h-4 sm:w-4" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {filteredDestinations.length === 0 && (
            <div className="text-center py-10 sm:py-12 lg:py-16">
              <p className="text-muted-foreground text-sm sm:text-base lg:text-lg">No destinations found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">
              Don't See Your Dream Destination?
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg mb-8 sm:mb-10 px-2">
              We plan customized trips to destinations worldwide. Tell us where you want to go, 
              and we'll make it happen.
            </p>
            <Button variant="gold" size="lg" className="w-full sm:w-auto" asChild>
              <Link to="/contact">
                Custom Trip Request
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Destinations;
