import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import Lenis from '@studio-freight/lenis';

import Home from "./pages/Home";
import Opportunities from "./pages/Opportunities";
import CampaignDetail from "./pages/CampaignDetail";
import Auth from "./pages/Auth";
import About from "./pages/About";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";
import Onboarding from "./pages/Onboarding";
import CreateCampaign from "./pages/CreateCampaign";
import Applications from "./pages/Applications";
import Collaboration from "./pages/Collaboration";
import Wallet from "./pages/Wallet";
import Analytics from "./pages/Analytics";
import Ratings from "./pages/Ratings";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import CreatorsList from "./components/CreatorsList";

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen bg-background">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/opportunities" element={<Opportunities />} />
              <Route path="/creators" element={<CreatorsList />} />
              <Route path="/campaign/:id" element={<CampaignDetail />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/about" element={<About />} />
              <Route path="/terms" element={<TermsOfService />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/create-campaign" element={<CreateCampaign />} />
              <Route path="/applications" element={<Applications />} />
              <Route path="/collaboration/:id" element={<Collaboration />} />
              <Route path="/wallet" element={<Wallet />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/ratings" element={<Ratings />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
