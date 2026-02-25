import { BrowserRouter } from "react-router-dom";
import { Providers } from "./providers";
import { AppRoutes } from "./routes";
import ScrollToTop from "@/components/layout/ScrollToTop";
import { FloatingSocial } from "@/components/common/FloatingSocial";
import { Chatbot } from "@/components/common/Chatbot";

const App = () => (
  <Providers>
    <BrowserRouter>
      <ScrollToTop />
      <FloatingSocial />
      <AppRoutes />
    </BrowserRouter>
    <Chatbot />
  </Providers>
);

export default App;
