import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const faqs = [
  {
    question: "What types of events do you plan and manage?",
    answer: "We handle a wide range of events including destination weddings, corporate conferences, team-building retreats, private celebrations (birthdays, anniversaries), honeymoon travel packages, luxury tours, and cultural events. Our expertise spans both personal and professional occasions.",
  },
  {
    question: "Do you offer end-to-end event management services?",
    answer: "Yes! We provide comprehensive end-to-end management from initial concept and planning through execution and post-event follow-ups. This includes venue selection, vendor coordination, travel arrangements, decor, catering, entertainment, and on-site management.",
  },
  {
    question: "Can you customize events according to our budget?",
    answer: "Absolutely. We work with various budget ranges and tailor our services to meet your specific financial requirements. During our initial consultation, we'll discuss your vision and budget to create a customized plan that delivers the best value.",
  },
  {
    question: "What destinations do you cover for travel and events?",
    answer: "We operate across domestic and international destinations. Our popular locations include Santorini, Maldives, Swiss Alps, Bali, Dubai, Thailand, and various Indian destinations. We can also help you discover unique off-the-beaten-path locations.",
  },
  {
    question: "How far in advance should I book your services?",
    answer: "For destination weddings and large corporate events, we recommend booking 6-12 months in advance. For smaller events and travel packages, 2-3 months notice is typically sufficient. However, we can accommodate urgent requests based on availability.",
  },
  {
    question: "Do you provide on-site support during events?",
    answer: "Yes, our dedicated team provides on-site coordination throughout your event to ensure everything runs smoothly. We handle real-time problem-solving, vendor management, guest coordination, and timeline execution so you can enjoy the occasion stress-free.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className={cn(
          "text-center max-w-3xl mx-auto mb-10 sm:mb-12 lg:mb-16 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <span className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs sm:text-sm font-semibold tracking-wide mb-4">
            FAQs
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 leading-tight">
            Common Questions
            <span className="text-primary"> Answered</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base lg:text-lg px-4 sm:px-0 leading-relaxed">
            Find answers to frequently asked questions about our travel and 
            event planning services.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={cn(
                "bg-card rounded-xl sm:rounded-2xl border overflow-hidden transition-all duration-500",
                openIndex === index 
                  ? "border-primary/30 shadow-md" 
                  : "border-border/50 shadow-sm hover:border-border",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}
              style={{ 
                transitionDelay: isVisible ? `${index * 80}ms` : "0ms"
              }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className={cn(
                  "w-full flex items-center justify-between p-4 sm:p-5 lg:p-6 text-left transition-colors duration-300",
                  openIndex === index ? "bg-primary/5" : "hover:bg-muted/50"
                )}
              >
                <h3 className={cn(
                  "font-display text-sm sm:text-base lg:text-lg font-semibold pr-3 sm:pr-4 transition-colors duration-300",
                  openIndex === index ? "text-primary" : "text-foreground"
                )}>
                  {faq.question}
                </h3>
                <div className={cn(
                  "w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300",
                  openIndex === index 
                    ? "bg-primary text-primary-foreground rotate-180" 
                    : "bg-muted text-muted-foreground"
                )}>
                  <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
              </button>
              <div
                className={cn(
                  "grid transition-all duration-400 ease-in-out",
                  openIndex === index ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-4 sm:px-5 lg:px-6 pb-4 sm:pb-5 lg:pb-6 text-muted-foreground text-sm sm:text-base leading-relaxed">
                    {faq.answer}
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
