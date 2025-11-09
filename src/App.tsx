import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProfileProvider } from "@/contexts/UserProfileContext";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import Auth from "./pages/Auth";
import MasterData from "./pages/MasterData";
import QCM from "./pages/QCM";
import Tests from "./pages/Tests";
import TestBuilder from "./pages/TestBuilder";
import SessionBuilder from "./pages/SessionBuilder";
import SessionMonitoring from "./pages/SessionMonitoring";
import SessionArchive from "./pages/SessionArchive";
import Sessions from "./pages/Sessions";
import StandardTestManagement from "./pages/StandardTestManagement";
import StandardSessionManagement from "./pages/StandardSessionManagement";
import RecruitmentTestManagement from "./pages/RecruitmentTestManagement";
import RecruitmentSessionManagement from "./pages/RecruitmentSessionManagement";
import Analytics from "./pages/Analytics";
import Participants from "./pages/Participants";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <UserProfileProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/master-data" element={<MasterData />} />
            <Route path="/qcm" element={<QCM />} />
            <Route path="/tests" element={<Tests />} />
            <Route path="/tests/standard" element={<StandardTestManagement />} />
            <Route path="/tests/recruitment" element={<RecruitmentTestManagement />} />
            <Route path="/tests/builder" element={<TestBuilder />} />
            <Route path="/tests/standard/sessions" element={<StandardSessionManagement />} />
            <Route path="/tests/recruitment/sessions" element={<RecruitmentSessionManagement />} />
            <Route path="/tests/session-builder" element={<SessionBuilder />} />
            <Route path="/tests/monitoring" element={<SessionMonitoring />} />
            <Route path="/tests/archive" element={<SessionArchive />} />
            <Route path="/sessions" element={<Sessions />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/participants" element={<Participants />} />
            <Route path="/settings" element={<Settings />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </UserProfileProvider>
  </QueryClientProvider>
);

export default App;
