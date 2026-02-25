import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout";

const TermsOfService = () => {
  return (
    <Layout>
      <Helmet>
        <title>Terms of Service | DestinOPlanners - Events & Tourism</title>
        <meta name="description" content="Terms of Service for DestinOPlanners - Terms and conditions for our event planning and tourism services." />
      </Helmet>
      
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary to-secondary/90 text-white py-24 lg:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl lg:text-5xl font-bold mb-4">
            Terms of <span className="text-primary">Service</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            Please read these terms carefully before using our services.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto prose prose-lg dark:prose-invert">
            <p className="text-muted-foreground text-sm mb-8">
              Last updated: January 2026
            </p>

            <h2 className="font-display text-2xl font-semibold text-foreground mt-8 mb-4">
              1. Services
            </h2>
            <p className="text-muted-foreground mb-6">
              DestinOPlanners provides event planning and tourism services including but not limited to 
              destination weddings, corporate events, tourism packages, private celebrations, and 
              cultural events throughout Tamil Nadu and India.
            </p>

            <h2 className="font-display text-2xl font-semibold text-foreground mt-8 mb-4">
              2. Booking & Payments
            </h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
              <li>A non-refundable deposit of 30% is required to confirm your booking</li>
              <li>Full payment is due 14 days before the event/travel date</li>
              <li>We accept payments via bank transfer, UPI, and major credit cards</li>
              <li>All prices are quoted in Indian Rupees (INR) unless otherwise stated</li>
            </ul>

            <h2 className="font-display text-2xl font-semibold text-foreground mt-8 mb-4">
              3. Cancellation Policy
            </h2>
            <div className="bg-muted/50 rounded-lg p-6 mb-6">
              <ul className="text-muted-foreground space-y-2">
                <li><strong>60+ days before event:</strong> 70% refund of total amount</li>
                <li><strong>30-59 days before event:</strong> 50% refund of total amount</li>
                <li><strong>15-29 days before event:</strong> 25% refund of total amount</li>
                <li><strong>Less than 15 days:</strong> No refund</li>
              </ul>
            </div>
            <p className="text-muted-foreground mb-6">
              Cancellations must be submitted in writing via email to destinoplanners26@gmail.com.
            </p>

            <h2 className="font-display text-2xl font-semibold text-foreground mt-8 mb-4">
              4. Client Responsibilities
            </h2>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
              <li>Provide accurate information for bookings and reservations</li>
              <li>Ensure valid travel documents (passports, visas) for international travel</li>
              <li>Inform us of any special requirements or dietary restrictions in advance</li>
              <li>Adhere to venue rules and local regulations during events</li>
            </ul>

            <h2 className="font-display text-2xl font-semibold text-foreground mt-8 mb-4">
              5. Limitation of Liability
            </h2>
            <p className="text-muted-foreground mb-6">
              DestinOPlanners acts as an intermediary between clients and third-party vendors. 
              We are not liable for the actions, errors, or omissions of hotels, airlines, venues, 
              or other service providers. We recommend purchasing comprehensive travel and event insurance.
            </p>

            <h2 className="font-display text-2xl font-semibold text-foreground mt-8 mb-4">
              6. Force Majeure
            </h2>
            <p className="text-muted-foreground mb-6">
              We are not responsible for delays or cancellations due to circumstances beyond our control, 
              including natural disasters, pandemics, strikes, civil unrest, or government restrictions.
            </p>

            <h2 className="font-display text-2xl font-semibold text-foreground mt-8 mb-4">
              7. Intellectual Property
            </h2>
            <p className="text-muted-foreground mb-6">
              All content on this website, including text, images, logos, and designs, is the property 
              of DestinOPlanners and protected by copyright laws. Unauthorized use is prohibited.
            </p>

            <h2 className="font-display text-2xl font-semibold text-foreground mt-8 mb-4">
              8. Governing Law
            </h2>
            <p className="text-muted-foreground mb-6">
              These terms are governed by the laws of India. Any disputes shall be subject to the 
              exclusive jurisdiction of the courts in Coimbatore, Tamil Nadu.
            </p>

            <h2 className="font-display text-2xl font-semibold text-foreground mt-8 mb-4">
              9. Contact Information
            </h2>
            <div className="bg-muted/50 rounded-lg p-6 text-muted-foreground">
              <p><strong>DestinOPlanners</strong></p>
              <p>Sulur, Coimbatore, Tamil Nadu - 641402</p>
              <p>Email: destinoplanners26@gmail.com</p>
              <p>Phone: +91 8056046266 | +91 8870268694</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TermsOfService;
