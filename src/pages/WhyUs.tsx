import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Award, 
  Clock, 
  Shield, 
  Users, 
  Globe, 
  Heart, 
  Headphones,
  CheckCircle,
  Star
} from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "15+ Years of Excellence",
    description: "Over a decade of experience crafting exceptional events and tourism experiences for discerning clients worldwide.",
  },
  {
    icon: Users,
    title: "Personalized Approach",
    description: "Every journey and event is uniquely tailored to your preferences, ensuring a truly bespoke experience.",
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "Trusted partnerships with premium hotels, venues, and local experts across 50+ countries.",
  },
  {
    icon: Shield,
    title: "Trusted & Reliable",
    description: "Full transparency, secure booking processes, and comprehensive travel protection for peace of mind.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock assistance before, during, and after your journey for seamless experiences.",
  },
  {
    icon: Headphones,
    title: "Dedicated Concierge",
    description: "A personal concierge assigned to your booking, ensuring every detail is perfectly handled.",
  },
];

const stats = [
  { value: "500+", label: "Happy Clients" },
  { value: "50+", label: "Destinations" },
  { value: "200+", label: "Events Managed" },
  { value: "15+", label: "Years Experience" },
];

const testimonials = [
  {
    name: "Jennifer & David Wilson",
    role: "Destination Wedding - Italy",
    content: "From the moment we contacted DestinOPlanners, we knew we were in good hands. Our Tuscan wedding was beyond our wildest dreams. Every detail was perfect!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Robert Chen",
    role: "Luxury Safari - Kenya",
    content: "The African safari arranged by DestinOPlanners was the trip of a lifetime. The lodges, guides, and experiences were all world-class. Absolutely unforgettable!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Amanda Foster",
    role: "Corporate Retreat - Maldives",
    content: "Our company retreat was flawlessly executed. The team building activities, accommodation, and logistics were handled with exceptional professionalism.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
  },
];

const certifications = [
  "IATA Accredited",
  "Luxury Travel Network Member",
  "Certified Destination Wedding Planner",
  "Sustainable Tourism Certified",
];

const WhyUs = () => {
  return (
    <Layout>
      <Helmet>
        <title>Why Choose Us - DestinOPlanners | Trusted Travel Partner</title>
        <meta name="description" content="15+ years of excellence, 500+ happy clients, 50+ destinations. Discover why clients trust DestinOPlanners for events and tourism." />
      </Helmet>

      {/* Hero */}
      <section className="pt-32 pb-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-4 py-1 bg-primary/20 rounded-full text-primary text-sm font-medium tracking-wide mb-6">
              Why Choose Us
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mb-6">
              Your Trusted Partner for
              <span className="text-primary"> Extraordinary Experiences</span>
            </h1>
            <p className="text-secondary-foreground/70 text-lg max-w-2xl mx-auto">
              Discover why hundreds of clients trust DestinOPlanners for their most 
              important journeys and celebrations.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-foreground/80 text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reasons */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1 bg-accent rounded-full text-primary text-sm font-medium tracking-wide mb-4">
              Our Strengths
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              What Sets Us Apart
            </h2>
            <p className="text-muted-foreground text-lg">
              We combine expertise, passion, and dedication to deliver experiences 
              that exceed expectations every time.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reasons.map((reason) => (
              <div
                key={reason.title}
                className="bg-card p-8 rounded-2xl shadow-elegant hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                  <reason.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-1 bg-accent rounded-full text-primary text-sm font-medium tracking-wide mb-4">
              Testimonials
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Client Success Stories
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-card p-8 rounded-2xl shadow-elegant"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-8 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-primary"
                  />
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-block px-4 py-1 bg-accent rounded-full text-primary text-sm font-medium tracking-wide mb-4">
                Credentials
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Certified Excellence
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert) => (
                <div
                  key={cert}
                  className="flex items-center gap-4 p-6 bg-accent/50 rounded-xl"
                >
                  <CheckCircle className="h-6 w-6 text-primary shrink-0" />
                  <span className="font-medium text-foreground">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Heart className="h-12 w-12 text-primary mx-auto mb-6" />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground mb-6">
              Ready to Experience the Difference?
            </h2>
            <p className="text-secondary-foreground/70 text-lg mb-10">
              Join hundreds of satisfied clients who trust DestinOPlanners for their 
              most important journeys and celebrations.
            </p>
            <Button variant="gold" size="xl" asChild>
              <Link to="/contact">
                Start Planning Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default WhyUs;
