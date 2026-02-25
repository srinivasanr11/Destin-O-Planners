import { Star, Quote } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "Kalai",
    role: "Groom to be",
    content: "DestinOPlanners made our Santorini wedding absolutely magical. Every detail was perfect, from the venue to the sunset ceremony. We couldn't have asked for a better team!",
    rating: 4,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Girija",
    role: "Birthday party",
    content: "Our annual conference was seamlessly organized. The team handled everything professionally, and our 300+ attendees had an incredible experience. Highly recommended!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Emily & James Roberts",
    role: "Birthday party",
    content: "The Maldives package exceeded all expectations. Private villa, personalized itinerary, and attention to detail made it the honeymoon of our dreams.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop&crop=face",
  },
];

export function TestimonialsSection() {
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
            Client Stories
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            What Our Clients
            <span className="text-primary"> Say About Us</span>
          </h2>
          <p className="text-white/70 text-sm sm:text-base lg:text-lg px-4 sm:px-0 leading-relaxed">
            Don't just take our word for it. Here's what our satisfied clients 
            have to say about their experiences with DestinOPlanners.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={cn(
                "group bg-white/8 rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-8 border border-white/10 hover:border-primary/40 transition-all duration-500 relative",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
              style={{ 
                transitionDelay: isVisible ? `${index * 100}ms` : "0ms"
              }}
            >
              {/* Quote icon */}
              <Quote className="absolute top-5 right-5 h-8 w-8 text-primary/25" />

              {/* Rating */}
              <div className="flex gap-0.5 mb-4 sm:mb-5">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-white/85 mb-6 leading-relaxed text-sm sm:text-base">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 sm:gap-4 pt-4 border-t border-white/10">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover ring-2 ring-primary/40"
                />
                <div>
                  <h4 className="font-semibold text-white text-sm sm:text-base">
                    {testimonial.name}
                  </h4>
                  <p className="text-white/60 text-xs sm:text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
