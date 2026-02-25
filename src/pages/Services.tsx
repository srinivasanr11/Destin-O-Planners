import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Plane, Heart, Building2, Calendar, Compass, Ship, Mountain, Sparkles, Baby, Home, Music } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const mainServices = [
  {
    id: "domestic",
    icon: Plane,
    title: "Domestic Tours",
    description: "Explore the incredible diversity of India - from the backwaters of Kerala to the deserts of Rajasthan, the beaches of Goa to the mountains of Himachal. We craft perfect Indian getaways.",
    features: ["Customized itineraries", "Premium accommodations", "Local guides", "24/7 support"],
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&h=500&fit=crop&q=80",
    price: "Starting from ₹15,000",
  },
  {
    id: "international",
    icon: Compass,
    title: "International Tours",
    description: "Discover the world's most extraordinary destinations with our carefully curated travel experiences. From exotic beaches to cultural expeditions, we create journeys that inspire.",
    features: ["Visa assistance", "Flight bookings", "Luxury hotels", "Travel insurance"],
    image: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=600&h=500&fit=crop&q=80",
    price: "Starting from ₹80,000",
  },
  {
    id: "honeymoon",
    icon: Heart,
    title: "Honeymoon Packages",
    description: "Begin your happily ever after with a romantic getaway designed just for two. Private villas, candlelit dinners, and unforgettable experiences await.",
    features: ["Romantic settings", "Couple experiences", "Privacy guaranteed", "Special touches"],
    image: "https://images.unsplash.com/photo-1439539698758-ba2680ecadb9?w=600&h=500&fit=crop&q=80",
    price: "Starting from ₹50,000",
  },
  {
    id: "conferences",
    icon: Building2,
    title: "Corporate Events",
    description: "Elevate your business gatherings with our professional event management services. From intimate executive retreats to large-scale conferences, we deliver flawless execution.",
    features: ["Venue sourcing", "AV equipment", "Catering coordination", "Team activities"],
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=500&fit=crop&q=80",
    price: "Custom pricing",
  },
];

const additionalServices = [
  {
    id: "group",
    icon: Calendar,
    title: "Group Tours",
    description: "Fun-filled group travel experiences with like-minded travelers. Perfect for friends, families, or solo adventurers.",
    price: "From ₹20,000",
  },
  {
    id: "adventure",
    icon: Mountain,
    title: "Adventure Travel",
    description: "Thrilling expeditions for the adventurous spirit—trekking, camping, paragliding, and more.",
    price: "From ₹25,000",
  },
  {
    id: "team-building",
    icon: Ship,
    title: "Team Building",
    description: "Corporate team building activities and retreats designed to strengthen bonds and boost morale.",
    price: "Custom pricing",
  },
  {
    id: "awards",
    icon: Sparkles,
    title: "Award Ceremonies",
    description: "Grand award nights and gala dinners with complete event production and management.",
    price: "Custom pricing",
  },
  {
    id: "babyshower",
    icon: Baby,
    title: "Baby Showers",
    description: "Celebrate the arrival of your little one with beautifully themed baby shower events.",
    price: "From ₹30,000",
  },
  {
    id: "housewarming",
    icon: Home,
    title: "Housewarming Events",
    description: "Traditional Griha Pravesh ceremonies and modern housewarming celebrations.",
    price: "From ₹25,000",
  },
  {
    id: "cultural",
    icon: Music,
    title: "Cultural Events",
    description: "Religious ceremonies, pujas, and cultural celebrations organized with care and tradition.",
    price: "From ₹20,000",
  },
  {
    id: "launches",
    icon: Sparkles,
    title: "Product Launches",
    description: "Make a lasting impression with professionally managed product launch events.",
    price: "Custom pricing",
  },
];

const Services = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <Layout>
      <Helmet>
        <title>Services - DestinOPlanners | Events and Tourism</title>
        <meta name="description" content="Premium travel packages, destination weddings, corporate events, honeymoon planning. Domestic & international tours starting from ₹15,000." />
      </Helmet>

      {/* Hero */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-3 sm:px-4 py-1 bg-primary/20 rounded-full text-primary text-xs sm:text-sm font-medium tracking-wide mb-4 sm:mb-6">
              Our Services
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mb-4 sm:mb-6">
              Exceptional Experiences,
              <span className="text-primary"> Flawlessly Delivered</span>
            </h1>
            <p className="text-secondary-foreground/70 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-2">
              From dream vacations to milestone celebrations, our comprehensive services 
              cover every aspect of luxury events and tourism.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="space-y-16 sm:space-y-20 lg:space-y-24">
            {mainServices.map((service, index) => (
              <div
                id={service.id}
                key={service.title}
                className={cn(
                  "grid lg:grid-cols-2 gap-8 lg:gap-16 items-center scroll-mt-24 transition-all duration-700",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                )}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-lg sm:rounded-xl bg-accent flex items-center justify-center mb-4 sm:mb-6">
                    <service.icon className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-primary" />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4">
                    {service.title}
                  </h2>
                  <div className="inline-block px-3 sm:px-4 py-1 bg-primary/10 text-primary font-semibold text-xs sm:text-sm rounded-full mb-4 sm:mb-6">
                    {service.price}
                  </div>
                  <p className="text-muted-foreground text-sm sm:text-base lg:text-lg mb-6 sm:mb-8">
                    {service.description}
                  </p>
                  <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 sm:gap-3">
                        <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <ArrowRight className="h-2 w-2 sm:h-3 sm:w-3 text-primary" />
                        </div>
                        <span className="text-foreground text-sm sm:text-base">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="gold" size="default" className="w-full sm:w-auto" asChild>
                    <Link to="/contact">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-[280px] sm:h-[350px] lg:h-[450px] object-cover rounded-xl sm:rounded-2xl shadow-elegant"
                    />
                    <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 bg-primary rounded-xl sm:rounded-2xl flex items-center justify-center shadow-gold-glow hidden sm:flex">
                      <service.icon className="h-8 w-8 sm:h-10 sm:w-10 lg:h-12 lg:w-12 text-primary-foreground" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 sm:py-20 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-16">
            <span className="inline-block px-3 sm:px-4 py-1 bg-accent rounded-full text-primary text-xs sm:text-sm font-medium tracking-wide mb-3 sm:mb-4">
              More Services
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">
              Specialized Experiences
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg px-2">
              Beyond our core offerings, we provide a range of specialized services 
              tailored to unique interests and occasions.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
            {additionalServices.map((service, index) => (
              <div
                id={service.id}
                key={service.title}
                className={cn(
                  "bg-card p-4 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl shadow-elegant hover:shadow-lg transition-all duration-300 group scroll-mt-24",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                )}
                style={{ transitionDelay: `${(mainServices.length + index) * 100}ms` }}
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-lg sm:rounded-xl bg-accent flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary transition-colors duration-300">
                  <service.icon className="h-5 w-5 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <h3 className="font-display text-sm sm:text-base lg:text-lg font-semibold text-foreground mb-1.5 sm:mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-xs sm:text-sm mb-2 sm:mb-3 leading-relaxed">
                  {service.description}
                </p>
                <span className="text-primary font-semibold text-xs sm:text-sm">{service.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 lg:py-24 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-secondary-foreground mb-4 sm:mb-6">
              Ready to Start Planning?
            </h2>
            <p className="text-secondary-foreground/70 text-sm sm:text-base lg:text-lg mb-8 sm:mb-10 px-2">
              Contact us today for a free consultation and let's bring your vision to life.
            </p>
            <Button variant="gold" size="lg" className="w-full sm:w-auto" asChild>
              <Link to="/contact">
                Request a Quote
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
