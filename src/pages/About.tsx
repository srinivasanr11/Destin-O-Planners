import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/Layout";
import { Award, Users, Shield, CheckCircle, Heart } from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We strive for perfection in every detail, ensuring your experience exceeds expectations.",
  },
  {
    icon: Users,
    title: "Personalization",
    description: "Every journey and event is uniquely tailored to reflect your vision and preferences.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "We pour our heart into every detail, driven by a genuine love for creating unforgettable moments.",
  },
  {
    icon: Shield,
    title: "Reliability",
    description: "Trust us to handle every aspect with professionalism, transparency, and care.",
  },
];

const team = [
  {
    name: "Alexandra Reynolds",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=280&h=280&fit=crop&crop=face&q=80",
  },
  {
    name: "Marcus Chen",
    role: "Head of Tourism",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=280&h=280&fit=crop&crop=face&q=80",
  },
  {
    name: "Isabella Martinez",
    role: "Events Director",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=280&h=280&fit=crop&crop=face&q=80",
  },
  {
    name: "David Thompson",
    role: "Client Relations",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=280&h=280&fit=crop&crop=face&q=80",
  },
];

const About = () => {
  return (
    <Layout>
      <Helmet>
        <title>About Us - DestinOPlanners | Our Story & Team</title>
        <meta name="description" content="Learn about DestinOPlanners - Coimbatore's trusted events and tourism company creating unforgettable experiences across Tamil Nadu." />
      </Helmet>

      {/* Hero */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-3 sm:px-4 py-1 bg-primary/20 rounded-full text-primary text-xs sm:text-sm font-medium tracking-wide mb-4 sm:mb-6">
              About Us
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mb-4 sm:mb-6">
              Crafting Dreams Into
              <span className="text-primary"> Reality</span>
            </h1>
            <p className="text-secondary-foreground/70 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-2">
              For over a decade, DestinOPlanners has been the trusted partner for discerning 
              travelers and event planners seeking extraordinary experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 sm:py-20 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div>
              <div className="text-center sm:text-left">
                <span className="inline-block px-3 sm:px-4 py-1 bg-accent rounded-full text-primary text-xs sm:text-sm font-medium tracking-wide mb-4 sm:mb-6">
                  Our Story
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">
                A Passion for Perfection
              </h2>
              <div className="space-y-3 sm:space-y-4 text-muted-foreground text-sm sm:text-base">
                <p className="text-justify">
                  Based in the heart of Coimbatore, DestinOPlanners curates authentic 
                  travel and event experiences across Tamil Nadu and South India. From 
                  ancient temples and UNESCO heritage sites to misty hill stations, 
                  pristine beaches, and rich local cultures, our deep regional expertise 
                  shapes every itinerary. We take pride in showcasing the beauty of our 
                  homeland while delivering world-class service and truly unforgettable 
                  experiences.
                </p>
              </div>
              <div className="mt-6 sm:mt-8 flex items-center justify-center sm:justify-start gap-6 sm:gap-8">
                <div className="text-center sm:text-left">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-primary">2026</div>
                  <div className="text-muted-foreground text-xs sm:text-sm">Est. Year</div>
                </div>
                <div className="text-center sm:text-left">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-primary">50+</div>
                  <div className="text-muted-foreground text-xs sm:text-sm">Destinations</div>
                </div>
                <div className="text-center sm:text-left">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-primary">100%</div>
                  <div className="text-muted-foreground text-xs sm:text-sm">Dedication</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=500&fit=crop&q=80"
                alt="Our team at work"
                loading="lazy"
                className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover rounded-2xl shadow-elegant"
              />
              <div className="absolute -bottom-8 -left-8 bg-card p-6 rounded-xl shadow-elegant hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                    <Heart className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Proudly</div>
                    <div className="text-primary font-bold">Coimbatore Based</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-16">
            <span className="inline-block px-3 sm:px-4 py-1 bg-accent rounded-full text-primary text-xs sm:text-sm font-medium tracking-wide mb-3 sm:mb-4">
              Our Values
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">
              What Drives Us
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg px-2">
              Our core values guide every decision we make and every experience we create.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-card p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl shadow-elegant hover:shadow-lg transition-shadow duration-300 text-center"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-lg sm:rounded-xl bg-accent flex items-center justify-center mx-auto mb-3 sm:mb-4 lg:mb-6">
                  <value.icon className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-primary" />
                </div>
                <h3 className="font-display text-sm sm:text-base lg:text-xl font-semibold text-foreground mb-2 sm:mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 sm:py-20 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-16">
            <span className="inline-block px-3 sm:px-4 py-1 bg-accent rounded-full text-primary text-xs sm:text-sm font-medium tracking-wide mb-3 sm:mb-4">
              Our Team
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">
              Meet the Experts
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg px-2">
              Our dedicated team brings together diverse expertise and a shared passion 
              for creating exceptional experiences.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="group text-center"
              >
                <div className="relative mb-4 sm:mb-6 overflow-hidden rounded-xl sm:rounded-2xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="font-display text-sm sm:text-lg lg:text-xl font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="text-primary text-xs sm:text-sm font-medium">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 sm:py-20 lg:py-24 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-3 sm:px-4 py-1 bg-primary/20 rounded-full text-primary text-xs sm:text-sm font-medium tracking-wide mb-4 sm:mb-6">
              Our Mission
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-secondary-foreground mb-6 sm:mb-8 px-2">
              To transform ordinary moments into
              <span className="text-primary"> extraordinary memories</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mt-8 sm:mt-12">
              <div className="flex flex-col items-center">
                <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-primary mb-3 sm:mb-4" />
                <h3 className="font-semibold text-secondary-foreground mb-1 sm:mb-2 text-sm sm:text-base">Personalized Service</h3>
                <p className="text-secondary-foreground/70 text-xs sm:text-sm">Tailored experiences for every client</p>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-primary mb-3 sm:mb-4" />
                <h3 className="font-semibold text-secondary-foreground mb-1 sm:mb-2 text-sm sm:text-base">Attention to Detail</h3>
                <p className="text-secondary-foreground/70 text-xs sm:text-sm">Perfection in every aspect</p>
              </div>
              <div className="flex flex-col items-center">
                <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-primary mb-3 sm:mb-4" />
                <h3 className="font-semibold text-secondary-foreground mb-1 sm:mb-2 text-sm sm:text-base">Lasting Relationships</h3>
                <p className="text-secondary-foreground/70 text-xs sm:text-sm">Building trust that endures</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
