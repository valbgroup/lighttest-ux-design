import { useState } from "react";
import { 
  LayoutDashboard, 
  BookOpen, 
  BarChart3, 
  Settings,
  Database,
  Users,
  GraduationCap,
  Briefcase,
  TestTube,
  CalendarClock,
  ChevronDown,
  Building2,
  ClipboardList,
  History
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useUserProfile } from "@/contexts/UserProfileContext";

export const Sidebar = () => {
  const { profile } = useUserProfile();
  const [standardTestsOpen, setStandardTestsOpen] = useState(false);
  const [recruitmentTestsOpen, setRecruitmentTestsOpen] = useState(false);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);

  const showRecruitmentTests = profile === "Professional";

  return (
    <aside className="hidden md:flex w-64 flex-col border-r bg-card">
      <nav className="flex-1 space-y-1 p-4">
        {/* Dashboard */}
        <NavLink
          to="/client/dashboard"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
            "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
          activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
        >
          <LayoutDashboard className="h-5 w-5 flex-shrink-0" />
          <span className="flex-1">Dashboard</span>
        </NavLink>

        {/* Master Data */}
        <NavLink
          to="/client/master-data"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
            "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
          activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
        >
          <Database className="h-5 w-5 flex-shrink-0" />
          <span className="flex-1">Master Data</span>
        </NavLink>

        {/* QCM Management */}
        <NavLink
          to="/client/qcm"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
            "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
          activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
        >
          <BookOpen className="h-5 w-5 flex-shrink-0" />
          <span className="flex-1">QCM Management</span>
          <Badge variant="secondary" className="ml-auto">12</Badge>
        </NavLink>

        {/* Standard Tests Accordion */}
        <Collapsible open={standardTestsOpen} onOpenChange={setStandardTestsOpen}>
          <CollapsibleTrigger className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all w-full",
            "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}>
            <GraduationCap className="h-5 w-5 flex-shrink-0" />
            <span className="flex-1 text-left">Standard Tests</span>
            <ChevronDown className={cn(
              "h-4 w-4 transition-transform",
              standardTestsOpen && "transform rotate-180"
            )} />
          </CollapsibleTrigger>
          <CollapsibleContent className="pl-4 mt-1 space-y-1">
            <NavLink
              to="/client/tests/standard"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
            >
              <TestTube className="h-4 w-4 flex-shrink-0" />
              <span>Test Management</span>
            </NavLink>
            <NavLink
              to="/client/tests/standard/sessions"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
            >
              <CalendarClock className="h-4 w-4 flex-shrink-0" />
              <span>Session Management</span>
            </NavLink>
            <NavLink
              to="/client/tests/standard/participants"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
            >
              <Users className="h-4 w-4 flex-shrink-0" />
              <span>Participant Management</span>
            </NavLink>
          </CollapsibleContent>
        </Collapsible>

        {/* Recruitment Tests Accordion - Only for Professional */}
        {showRecruitmentTests && (
          <Collapsible open={recruitmentTestsOpen} onOpenChange={setRecruitmentTestsOpen}>
            <CollapsibleTrigger className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all w-full",
              "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}>
              <Briefcase className="h-5 w-5 flex-shrink-0" />
              <span className="flex-1 text-left">Recruitment Tests</span>
              <ChevronDown className={cn(
                "h-4 w-4 transition-transform",
                recruitmentTestsOpen && "transform rotate-180"
              )} />
            </CollapsibleTrigger>
            <CollapsibleContent className="pl-4 mt-1 space-y-1">
              <NavLink
                to="/client/tests/recruitment"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                  "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
                activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
              >
                <TestTube className="h-4 w-4 flex-shrink-0" />
                <span>Test Management</span>
              </NavLink>
              <NavLink
                to="/client/tests/recruitment/sessions"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                  "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
                activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
              >
                <CalendarClock className="h-4 w-4 flex-shrink-0" />
                <span>Session Management</span>
              </NavLink>
              <NavLink
                to="/client/tests/recruitment/participants"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                  "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
                activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
              >
                <Users className="h-4 w-4 flex-shrink-0" />
                <span>Participant Management</span>
              </NavLink>
            </CollapsibleContent>
          </Collapsible>
        )}

        {/* Analytics */}
        <NavLink
          to="/client/analytics"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
            "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
          activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
        >
          <BarChart3 className="h-5 w-5 flex-shrink-0" />
          <span className="flex-1">Analytics</span>
        </NavLink>

        {/* Workspace Accordion */}
        <Collapsible open={workspaceOpen} onOpenChange={setWorkspaceOpen}>
          <CollapsibleTrigger className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all w-full",
            "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}>
            <Building2 className="h-5 w-5 flex-shrink-0" />
            <span className="flex-1 text-left">Workspace</span>
            <ChevronDown className={cn(
              "h-4 w-4 transition-transform",
              workspaceOpen && "transform rotate-180"
            )} />
          </CollapsibleTrigger>
          <CollapsibleContent className="pl-4 mt-1 space-y-1">
            <NavLink
              to="/client/workspace/team"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
            >
              <Users className="h-4 w-4 flex-shrink-0" />
              <span>Team</span>
            </NavLink>
            <NavLink
              to="/client/workspace/participants"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
            >
              <ClipboardList className="h-4 w-4 flex-shrink-0" />
              <span>Registered</span>
            </NavLink>
            <NavLink
              to="/client/workspace/settings"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
            >
              <Settings className="h-4 w-4 flex-shrink-0" />
              <span>Settings</span>
            </NavLink>
            <NavLink
              to="/client/workspace/log"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
            >
              <History className="h-4 w-4 flex-shrink-0" />
              <span>Log</span>
            </NavLink>
          </CollapsibleContent>
        </Collapsible>
      </nav>

      {/* Footer */}
      <div className="border-t p-4">
        <div className="rounded-lg bg-muted/50 p-3">
          <p className="text-xs font-medium text-foreground">LightTest v2.6</p>
          <p className="text-xs text-muted-foreground mt-1">Powered by LightX</p>
        </div>
      </div>
    </aside>
  );
};