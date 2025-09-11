import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "./components/layout/DashboardLayout";
import Home from "./pages/Home";
import Farmer from "./pages/Farmer";
import Distributor from "./pages/Distributor";
import Retailer from "./pages/Retailer";
import Consumer from "./pages/Consumer";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={
            <DashboardLayout title="AgriTrace Dashboard" subtitle="Blockchain Supply Chain Transparency">
              <Home />
            </DashboardLayout>
          } />
          <Route path="/farmer" element={
            <DashboardLayout title="Farmer Portal" subtitle="Harvest with Confidence">
              <Farmer />
            </DashboardLayout>
          } />
          <Route path="/distributor" element={
            <DashboardLayout title="Distributor Hub" subtitle="Seamless Batch Transfers">
              <Distributor />
            </DashboardLayout>
          } />
          <Route path="/retailer" element={
            <DashboardLayout title="Retailer Dashboard" subtitle="Verify Before Sale">
              <Retailer />
            </DashboardLayout>
          } />
          <Route path="/consumer" element={
            <DashboardLayout title="Consumer Portal" subtitle="Scan. Verify. Trust.">
              <Consumer />
            </DashboardLayout>
          } />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
