import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ClientDashboard from "./components/ClientDashboard";
import ProviderDashboard from "./components/ProviderDashboard";
import ServicesSection from "./components/ServicesSection";
import ReservationPage from "./pages/ReservationPage";
import RegisterClientPage from "./pages/RegisterClientPage";
import RegisterProviderPage from "./pages/RegisterProviderPage";
import LoginClientPage from "./pages/LoginClientPage";
import LoginProviderPage from "./pages/LoginProviderPage";

// Ajout des nouveaux composants pour Stripe et ChatGPT
import StripePayment from "./components/StripePayment";
import OpenAIChat from "./components/OpenAIChat";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="light" storageKey="geoservice-ui-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/client/dashboard" element={<ClientDashboard />} />
            <Route path="/provider/dashboard" element={<ProviderDashboard />} />
            <Route path="/services" element={<ServicesSection showReserveButtons={true} />} />
            <Route path="/reservation" element={<ReservationPage />} />
            <Route path="/register-client" element={<RegisterClientPage />} />
            <Route path="/register-provider" element={<RegisterProviderPage />} />
            <Route path="/login-client" element={<LoginClientPage />} />
            <Route path="/login-provider" element={<LoginProviderPage />} />
            {/* Routes pour paiement et chat */}
            <Route path="/paiement-test" element={<StripePayment />} />
            <Route path="/chat-test" element={<OpenAIChat />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App; 