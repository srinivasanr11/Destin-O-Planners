import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import ScrollToTop from "./ScrollToTop";
import { FloatingSocial } from "@/components/common/FloatingSocial";
import { Chatbot } from "@/components/common/Chatbot";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingSocial />
      <Chatbot />
    </div>
  );
}
