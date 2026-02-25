import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout";
import {
  HeroSection,
  ServicesSection,
  WhyChooseUsSection,
  DestinationsSection,
  TestimonialsSection,
  FAQSection,
  CTASection,
} from "@/features/home";

const Index = () => {
  return (
    <Layout>
      <Helmet>
        <title>DestinOPlanners - Premium Wedding & Event Planner in Tamil Nadu</title>
        <meta name="description" content="Tamil Nadu's trusted premium event planner. Specializing in destination weddings in Coimbatore, Ooty, Mahabalipuram, and corporate events. Book your free consultation." />
      </Helmet>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <DestinationsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
