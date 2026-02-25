import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/Layout";

const PrivacyPolicy = () => {
  return (
    <Layout>
      <Helmet>
        <title>Privacy Policy | DestinOPlanners - Events & Tourism</title>
        <meta name="description" content="Privacy Policy for DestinOPlanners - Learn how we collect, use, and protect your personal information." />
      </Helmet>
      
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-secondary to-secondary/90 text-white py-24 lg:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-4xl lg:text-5xl font-bold mb-4">
            Privacy <span className="text-primary">Policy</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            Your privacy is important to us. This policy explains how we handle your information.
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
              1. Information We Collect
            </h2>
            <p className="text-muted-foreground mb-4">
              We collect information you provide directly to us, such as:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
              <li>Name and contact information (email, phone number)</li>
              <li>Event details and preferences</li>
              <li>Payment and billing information</li>
              <li>Communications and feedback</li>
            </ul>

            <h2 className="font-display text-2xl font-semibold text-foreground mt-8 mb-4">
              2. How We Use Your Information
            </h2>
            <p className="text-muted-foreground mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
              <li>Provide and improve our event planning and tourism services</li>
              <li>Process bookings and payments</li>
              <li>Send you updates about your events or travel packages</li>
              <li>Respond to your inquiries and requests</li>
              <li>Send promotional communications (with your consent)</li>
            </ul>

            <h2 className="font-display text-2xl font-semibold text-foreground mt-8 mb-4">
              3. Information Sharing
            </h2>
            <p className="text-muted-foreground mb-6">
              We do not sell your personal information. We may share your information with trusted vendors 
              and partners only as necessary to provide our services (e.g., hotels, venues, caterers) 
              and with your explicit consent.
            </p>

            <h2 className="font-display text-2xl font-semibold text-foreground mt-8 mb-4">
              4. Data Security
            </h2>
            <p className="text-muted-foreground mb-6">
              We implement appropriate security measures to protect your personal information against 
              unauthorized access, alteration, disclosure, or destruction. However, no method of 
              transmission over the Internet is 100% secure.
            </p>

            <h2 className="font-display text-2xl font-semibold text-foreground mt-8 mb-4">
              5. Your Rights
            </h2>
            <p className="text-muted-foreground mb-4">
              You have the right to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-6">
              <li>Access and receive a copy of your personal data</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Opt-out of marketing communications</li>
            </ul>

            <h2 className="font-display text-2xl font-semibold text-foreground mt-8 mb-4">
              6. Contact Us
            </h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions about this Privacy Policy, please contact us:
            </p>
            <div className="bg-muted/50 rounded-lg p-6 text-muted-foreground">
              <p><strong>DestinOPlanners</strong></p>
              <p>Sulur, Coimbatore, Tamil Nadu - 641402</p>
              <p>Email: destinoplanners26@gmail.com</p>
              <p>Phone: +91 8056046266</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicy;
