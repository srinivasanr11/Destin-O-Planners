import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, CheckCircle } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { cn } from "@/lib/utils";

export function CTASection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 bg-primary/5">
      <div className="container mx-auto px-4 sm:px-6">
        <div className={cn(
          "max-w-4xl mx-auto transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          {/* Card */}
          <div className="bg-card rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 border border-border shadow-lg text-center">
            <span className="inline-block px-4 py-1.5 bg-primary/10 rounded-full text-primary text-xs sm:text-sm font-semibold tracking-wide mb-4 sm:mb-6">
              Ready to Begin?
            </span>
            
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 leading-tight">
              Let's Plan Your Next
              <span className="text-primary"> Unforgettable Experience</span>
            </h2>
            
            <p className="text-muted-foreground text-sm sm:text-base lg:text-lg mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
              Whether it's a dream vacation, a magical wedding, or a corporate event, 
              our team is ready to turn your vision into reality. Contact us today for 
              a personalized consultation.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Button variant="gold" size="lg" className="w-full sm:w-auto text-sm sm:text-base shadow-lg" asChild>
                <Link to="/contact">
                  Get Your Free Quote
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-sm sm:text-base" asChild>
                <a href="tel:+1234567890">
                  <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                  Call Us Now
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-border">
              <div className="flex items-center gap-2 text-muted-foreground text-xs sm:text-sm">
                <CheckCircle className="h-4 w-4 text-primary" />
                No commitment required
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-xs sm:text-sm">
                <CheckCircle className="h-4 w-4 text-primary" />
                Free consultation
              </div>
              <div className="flex items-center gap-2 text-muted-foreground text-xs sm:text-sm">
                <CheckCircle className="h-4 w-4 text-primary" />
                24/7 support
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
