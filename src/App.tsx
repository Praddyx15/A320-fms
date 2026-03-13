
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import FMSTrainer from "./pages/FMSTrainer";
import MCDUFocusMode from "./pages/MCDUFocusMode";
import InstrumentPanelMode from "./pages/InstrumentPanelMode";
import PedestalMode from "./pages/PedestalMode";
import OverheadMode from "./pages/OverheadMode";
import SplitViewMode from "./pages/SplitViewMode";
import CustomLayoutMode from "./pages/CustomLayoutMode";
import TrainingMode from "./features/TrainingMode";
import ExamMode from "./features/ExamMode";
import ModulesPage from "./pages/ModulesPage";
// import FMSPrototypeApp from "@/integrations/FMS_Prototype/src/App";
import { OrientationLock } from "@/components/layout/OrientationLock";

const queryClient = new QueryClient();

const App = () => {
  // Enable dark mode by default for cockpit simulation
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <OrientationLock />
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/fms-trainer" element={<FMSTrainer />} />
            <Route path="/fms-trainer/mcdu-focus" element={<MCDUFocusMode />} />
            <Route path="/fms-trainer/instruments" element={<InstrumentPanelMode />} />
            <Route path="/fms-trainer/pedestal" element={<PedestalMode />} />
            <Route path="/fms-trainer/overhead" element={<OverheadMode />} />
            <Route path="/fms-trainer/split" element={<SplitViewMode />} />
            <Route path="/fms-trainer/custom" element={<CustomLayoutMode />} />
            <Route path="/training" element={<TrainingMode />} />
            <Route path="/exam" element={<ExamMode />} />
            <Route path="/modules" element={<ModulesPage />} />
            {/* <Route path="/fms-prototype/*" element={<FMSPrototypeApp />} /> */}
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
