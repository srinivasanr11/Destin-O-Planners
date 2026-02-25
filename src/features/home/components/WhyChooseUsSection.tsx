import { Users, Clock, MapPin, Headphones, Star, Briefcase, Lightbulb, Heart } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Users,
    title: "Friendly Team",
    description: "We listen to your needs and work closely with you to create the perfect experience.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "We commit to deadlines and ensure every event runs smoothly and punctually.",
  },
  {
    icon: MapPin,
    title: "Perfect Venues",
    description: "Access to the most stunning venues worldwide for any type of celebration.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our dedicated team is available around the clock to assist you anytime.",
  },
  {
    icon: Star,
    title: "Unforgettable Moments",
    description: "We craft experiences that create lasting memories for you and your guests.",
  },
  {
    icon: Briefcase,
    title: "Professional Management",
    description: "Expert planners with years of experience in events and tourism.",
  },
  {
    icon: Lightbulb,
    title: "Creative Ideas",
    description: "Innovative concepts and unique themes that set your event apart.",
  },
  {
    icon: Heart,
    title: "Personalized Service",
    description: "Every detail is customized to match your vision and preferences.",
  },
];

export function WhyChooseUsSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className={cn(
          "text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-16 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <span className="inline-block px-4 py-1.5 bg-primary/20 rounded-full text-primary text-xs sm:text-sm font-semibold tracking-wide mb-4">
            Why Choose Us
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            Your Trusted Partner for
            <span className="text-primary"> Exceptional Events</span>
          </h2>
          <p className="text-white/70 text-sm sm:text-base lg:text-lg px-4 sm:px-0 leading-relaxed">
            With years of experience and a passion for perfection, we deliver 
            memorable experiences that exceed expectations every time.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={cn(
                "group bg-white/8 rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 border border-white/10 hover:border-primary/50 hover:bg-white/12 transition-all duration-400",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
              style={{ 
                transitionDelay: isVisible ? `${index * 50}ms` : "0ms"
              }}
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary transition-colors duration-300">
                <feature.icon className="h-5 w-5 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-display text-sm sm:text-base lg:text-lg font-semibold text-white mb-1.5 sm:mb-2">
                {feature.title}
              </h3>
              <p className="text-white/60 text-xs sm:text-sm leading-relaxed line-clamp-3">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
