import { useState } from "react";
import { Helmet } from "react-helmet-async";
import emailjs from "@emailjs/browser";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Send,
  CheckCircle,
  AlertCircle
} from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["Kolathur", "Chennai, Tamil Nadu 600099"],
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+91 8870268694", "+91 7010462247"],
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["destinoplanners26@gmail.com"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Monday - Friday: 9AM - 7PM", "Saturday: 10AM - 4PM"],
  },
];

const socialLinks = [
  { icon: Facebook, href: "https://facebook.com/destinoplanners", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com/destinoplanners", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com/destinoplanners", label: "Twitter" },
  { icon: Linkedin, href: "https://linkedin.com/company/destinoplanners", label: "LinkedIn" },
];

const serviceOptions = [
  "Tourism Package",
  "Destination Wedding",
  "Birthday Party",
  "Honeymoon",
  "Private Celebration",
  "Other",
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setSubmitStatus("success");
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for your inquiry. We'll get back to you within 24 hours.",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitStatus("error");
      toast({
        title: "Failed to send message",
        description: "Please try again or contact us directly via phone or WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMessage = encodeURIComponent("Hello! I'm interested in your events and tourism services.");
  const whatsappLink = `https://wa.me/917010462247?text=${whatsappMessage}`;

  return (
    <Layout>
      <Helmet>
        <title>Contact Us - DestinOPlanners | Events and Tourism</title>
        <meta name="description" content="Get in touch with DestinOPlanners for premium travel packages, destination weddings, and corporate events. Located in Chennai, Tamil Nadu." />
      </Helmet>

      {/* Hero */}
      <section className="pt-24 sm:pt-32 pb-12 sm:pb-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block px-3 sm:px-4 py-1 bg-primary/20 rounded-full text-primary text-xs sm:text-sm font-medium tracking-wide mb-4 sm:mb-6">
              Contact Us
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-foreground mb-4 sm:mb-6">
              Let's Start Planning
              <span className="text-primary"> Your Dream</span>
            </h1>
            <p className="text-secondary-foreground/70 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-2">
              Have a question or ready to book? Reach out to our team and we'll 
              help you create an unforgettable experience.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 sm:py-20 lg:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Form */}
            <div className="bg-card rounded-xl sm:rounded-2xl p-5 sm:p-8 lg:p-12 shadow-elegant">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">
                Send Us a Message
              </h2>
              
              {/* Success Message */}
              {submitStatus === "success" && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <p className="text-green-800 text-sm">Message sent successfully! We'll respond within 24 hours.</p>
                </div>
              )}

              {/* Error Message */}
              {submitStatus === "error" && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
                  <AlertCircle className="h-5 w-5 text-red-600" />
                  <div className="text-red-800 text-sm">
                    <p>Failed to send message. Please try:</p>
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="underline font-medium">
                      Contact us on WhatsApp
                    </a>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="h-12"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                      Phone Number
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className="h-12"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full h-12 px-4 rounded-md border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Your Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your dream trip or event..."
                    rows={6}
                    className="resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="gold"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>


            </div>

            {/* Contact Info */}
            <div className="space-y-6 sm:space-y-8">
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">
                  Get in Touch
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base mb-6 sm:mb-8">
                  We're here to help you plan the perfect experience. Reach out through 
                  any of the channels below, and our team will respond within 24 hours.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-6">
                {contactInfo.map((info) => (
                  <div
                    key={info.title}
                    className="bg-muted/50 p-3 sm:p-4 lg:p-6 rounded-lg sm:rounded-xl"
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-lg sm:rounded-xl bg-accent flex items-center justify-center mb-2 sm:mb-3 lg:mb-4">
                      <info.icon className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground text-xs sm:text-sm lg:text-base mb-1 sm:mb-2">
                      {info.title}
                    </h3>
                    {info.lines.map((line, i) => (
                      <p key={i} className="text-muted-foreground text-[10px] sm:text-xs lg:text-sm">
                        {line}
                      </p>
                    ))}
                  </div>
                ))}
              </div>

              {/* Social */}
              <div className="pt-4 sm:pt-6 lg:pt-8">
                <h3 className="font-semibold text-foreground text-sm sm:text-base mb-3 sm:mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-3 sm:gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:border-primary hover:text-primary-foreground transition-colors"
                    >
                      <social.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-64 sm:h-80 lg:h-96 bg-muted/50 relative overflow-hidden">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31254.871953459!2d77.1167!3d11.0225!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8577a3f3e1f1d%3A0x5b0a3b6e5c7d8e9f!2sSulur%2C%20Coimbatore%2C%20Tamil%20Nadu%20641402!5e0!3m2!1sen!2sin!4v1703936966!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="DestinOPlanners Location - Sulur, Coimbatore"
          className="absolute inset-0"
        />
      </section>
    </Layout>
  );
};

export default Contact;
