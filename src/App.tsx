import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { UserProfileProvider } from "@/contexts/UserProfileContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Dashboard from "./pages/client/dashboard";
import MasterData from "./pages/client/master-data";
import QCM from "./pages/client/qcm";
import TestBuilder from "./pages/client/tests/builder";
import SessionBuilder from "./pages/client/tests/session-builder";
import SessionMonitoring from "./pages/client/tests/monitoring";
import SessionArchive from "./pages/client/tests/archive";
import StandardTestManagement from "./pages/client/tests/standard";
import StandardSessionManagement from "./pages/client/tests/standard/sessions";
import StandardParticipantManagement from "./pages/client/tests/standard/participants";
import RecruitmentTestManagement from "./pages/client/tests/recruitment";
import RecruitmentSessionManagement from "./pages/client/tests/recruitment/sessions";
import RecruitmentParticipantManagement from "./pages/client/tests/recruitment/participants";
import Analytics from "./pages/client/analytics";
import Team from "./pages/client/workspace/team";
import WorkspaceParticipants from "./pages/client/workspace/participants";
import WorkspaceSettings from "./pages/client/workspace/settings";
import WorkspaceLog from "./pages/client/workspace/log";
import Profile from "./pages/client/account/profile";
import Preferences from "./pages/client/account/preferences";
import NotificationsPage from "./pages/client/account/notifications";
import Security from "./pages/client/account/security";
import NotFound from "./pages/NotFound";
import { ParticipantLayout } from "./components/participant/ParticipantLayout";
import ParticipantDashboard from "./pages/participant/ParticipantDashboard";
import ParticipantTestSessions from "./pages/participant/ParticipantTestSessions";
import ParticipantResults from "./pages/participant/ParticipantResults";
import ParticipantCertificates from "./pages/participant/ParticipantCertificates";
import ParticipantSettings from "./pages/participant/ParticipantSettings";
import ParticipantHelp from "./pages/participant/ParticipantHelp";
import PrivateSessionTest from "./pages/participant/PrivateSessionTest";
import PublicSessionWelcome from "./pages/test/PublicSessionWelcome";
import PublicSessionTest from "./pages/test/PublicSessionTest";
import Legal from "./pages/public-site/Legal";
import Signup from "./pages/public-site/Signup";
import Login from "./pages/public-site/Login";
import ForgotPassword from "./pages/public-site/ForgotPassword";
import ResetPassword from "./pages/public-site/ResetPassword";
import RegisterParticipant, { RegisterParticipantThankYou } from "./pages/public-site/RegisterParticipant";
import SupabaseTest from "./pages/public-site/SupabaseTest";
import { BusinessLayout } from "./components/business-admin/BusinessLayout";
import BusinessDashboard from "./pages/business-admin/BusinessDashboard";
import BusinessWorkspaces from "./pages/business-admin/BusinessWorkspaces";
import BusinessPlans from "./pages/business-admin/BusinessPlans";
import BusinessUsers from "./pages/business-admin/BusinessUsers";
import BusinessSupport from "./pages/business-admin/BusinessSupport";
import BusinessFinance from "./pages/business-admin/BusinessFinance";
import GlobalParticipants from "./pages/business-admin/GlobalParticipants";
import BusinessSettings from "./pages/business-admin/BusinessSettings";
import { ClientLayout } from "./pages/client/layout/ClientLayout";
import ClientIndex from "./pages/client";
import LandingPage from "./pages/public-site/LandingPage";
import ClientHelp from "./pages/client/help";
import ParticipantsTickets from "./pages/client/participants-tickets";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <UserProfileProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Public Landing Page */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/legal" element={<Legal />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password/:token" element={<ResetPassword />} />
              <Route path="/register-participant" element={<RegisterParticipant />} />
              <Route path="/register-participant" element={<RegisterParticipant />} />
              <Route path="/register-participant/thank-you" element={<RegisterParticipantThankYou />} />
              <Route path="/supabase-test" element={<SupabaseTest />} />
              {/* Business Admin Routes */}
              <Route path="/business" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <BusinessLayout />
                </ProtectedRoute>
              }>
                <Route index element={<Navigate to="/business/dashboard" replace />} />
                <Route path="dashboard" element={<BusinessDashboard />} />
                <Route path="workspaces" element={<BusinessWorkspaces />} />
                <Route path="plans" element={<BusinessPlans />} />
                <Route path="users" element={<BusinessUsers />} />
                <Route path="support" element={<BusinessSupport />} />
                <Route path="finance" element={<BusinessFinance />} />
                <Route path="global-participants" element={<GlobalParticipants />} />
                <Route path="settings" element={<BusinessSettings />} />
              </Route>

              {/* Workspace/Client Backoffice Routes */}
              <Route path="/client" element={
                <ProtectedRoute allowedRoles={['client']}>
                  <ClientLayout />
                </ProtectedRoute>
              }>
                <Route index element={<ClientIndex />} />
                <Route path="auth" element={<Auth />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="master-data" element={<MasterData />} />
                <Route path="qcm" element={<QCM />} />
                <Route path="tests/standard" element={<StandardTestManagement />} />
                <Route path="tests/standard/sessions" element={<StandardSessionManagement />} />
                <Route path="tests/standard/participants" element={<StandardParticipantManagement />} />
                <Route path="tests/recruitment" element={<RecruitmentTestManagement />} />
                <Route path="tests/recruitment/sessions" element={<RecruitmentSessionManagement />} />
                <Route path="tests/recruitment/participants" element={<RecruitmentParticipantManagement />} />
                <Route path="tests/builder" element={<TestBuilder />} />
                <Route path="tests/session-builder" element={<SessionBuilder />} />
                <Route path="tests/monitoring" element={<SessionMonitoring />} />
                <Route path="tests/archive" element={<SessionArchive />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="help" element={<ClientHelp />} />
                <Route path="participants-tickets" element={<ParticipantsTickets />} />
                <Route path="workspace/team" element={<Team />} />
                <Route path="workspace/participants" element={<WorkspaceParticipants />} />
                <Route path="workspace/settings" element={<WorkspaceSettings />} />
                <Route path="workspace/log" element={<WorkspaceLog />} />
                <Route path="account/profile" element={<Profile />} />
                <Route path="account/preferences" element={<Preferences />} />
                <Route path="account/notifications" element={<NotificationsPage />} />
                <Route path="account/security" element={<Security />} />
              </Route>
              {/* Participant Portal Routes */}
              <Route path="/participant" element={
                <ProtectedRoute allowedRoles={['participant']}>
                  <ParticipantLayout />
                </ProtectedRoute>
              }>
                <Route path="dashboard" element={<ParticipantDashboard />} />
                <Route path="sessions" element={<ParticipantTestSessions />} />
                <Route path="results" element={<ParticipantResults />} />
                <Route path="certificates" element={<ParticipantCertificates />} />
                <Route path="settings" element={<ParticipantSettings />} />
                <Route path="help" element={<ParticipantHelp />} />
              </Route>
              {/* Private Session Test-Taking */}
              <Route path="/participant/session/:sessionId/start" element={<PrivateSessionTest />} />
              {/* Public Session Test-Taking */}
              <Route path="/test/:sessionCode" element={<PublicSessionWelcome />} />
              <Route path="/test/:sessionCode/start" element={<PublicSessionTest />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </UserProfileProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
