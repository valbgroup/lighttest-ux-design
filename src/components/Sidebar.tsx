import { useState } from "react";
import { 
  LayoutDashboard, 
  BookOpen, 
  ClipboardList, 
  BarChart3, 
  Settings,
  Database,
  Users,
  GraduationCap,
  Briefcase,
  FileText,
  CalendarDays,
  Activity,
  Archive,
  ChevronDown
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

  const showRecruitmentTests = profile === "Professional";

  return (
    <aside className="hidden md:flex w-64 flex-col border-r bg-card">
      <nav className="flex-1 space-y-1 p-4">
        {/* Dashboard */}
        <NavLink
          to="/dashboard"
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
          to="/master-data"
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
          to="/qcm"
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
              to="/tests/standard"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
            >
              <FileText className="h-4 w-4 flex-shrink-0" />
              <span>Test List</span>
            </NavLink>
            <NavLink
              to="/tests/builder?type=standard"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
              activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
            >
              <ClipboardList className="h-4 w-4 flex-shrink-0" />
              <span>Create Test</span>
            </NavLink>
            <div className="pl-2 border-l-2 border-border ml-2 mt-1 space-y-1">
              <NavLink
                to="/tests/standard/sessions"
                className={cn(
                  "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-all",
                  "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
                activeClassName="bg-primary/10 text-primary"
              >
                <CalendarDays className="h-3.5 w-3.5" />
                <span>Session List</span>
              </NavLink>
              <NavLink
                to="/tests/session-builder?type=standard"
                className={cn(
                  "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-all",
                  "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
                activeClassName="bg-primary/10 text-primary"
              >
                <CalendarDays className="h-3.5 w-3.5" />
                <span>Create Session</span>
              </NavLink>
              <NavLink
                to="/tests/monitoring?type=standard"
                className={cn(
                  "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-all",
                  "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
                activeClassName="bg-primary/10 text-primary"
              >
                <Activity className="h-3.5 w-3.5" />
                <span>Live Monitoring</span>
                <Badge variant="destructive" className="ml-auto text-[10px] h-4 px-1">Live</Badge>
              </NavLink>
              <NavLink
                to="/tests/archive?type=standard"
                className={cn(
                  "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-all",
                  "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
                activeClassName="bg-primary/10 text-primary"
              >
                <Archive className="h-3.5 w-3.5" />
                <span>Archive</span>
              </NavLink>
            </div>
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
                to="/tests/recruitment"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                  "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
                activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
              >
                <FileText className="h-4 w-4 flex-shrink-0" />
                <span>Test List</span>
              </NavLink>
              <NavLink
                to="/tests/builder?type=recruitment"
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                  "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
                activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
              >
                <ClipboardList className="h-4 w-4 flex-shrink-0" />
                <span>Create Test</span>
              </NavLink>
              <div className="pl-2 border-l-2 border-border ml-2 mt-1 space-y-1">
                <NavLink
                  to="/tests/recruitment/sessions"
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-all",
                    "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                  activeClassName="bg-primary/10 text-primary"
                >
                  <CalendarDays className="h-3.5 w-3.5" />
                  <span>Session List</span>
                </NavLink>
                <NavLink
                  to="/tests/session-builder?type=recruitment"
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-all",
                    "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                  activeClassName="bg-primary/10 text-primary"
                >
                  <CalendarDays className="h-3.5 w-3.5" />
                  <span>Create Session</span>
                </NavLink>
                <NavLink
                  to="/tests/monitoring?type=recruitment"
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-all",
                    "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                  activeClassName="bg-primary/10 text-primary"
                >
                  <Activity className="h-3.5 w-3.5" />
                  <span>Live Monitoring</span>
                </NavLink>
                <NavLink
                  to="/tests/archive?type=recruitment"
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs transition-all",
                    "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                  activeClassName="bg-primary/10 text-primary"
                >
                  <Archive className="h-3.5 w-3.5" />
                  <span>Archive</span>
                </NavLink>
              </div>
            </CollapsibleContent>
          </Collapsible>
        )}

        {/* Analytics */}
        <NavLink
          to="/analytics"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
            "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
          activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
        >
          <BarChart3 className="h-5 w-5 flex-shrink-0" />
          <span className="flex-1">Analytics</span>
        </NavLink>

        {/* Participants */}
        <NavLink
          to="/participants"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
            "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
          activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
        >
          <Users className="h-5 w-5 flex-shrink-0" />
          <span className="flex-1">Participants</span>
        </NavLink>

        {/* Settings */}
        <NavLink
          to="/settings"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
            "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
          activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
        >
          <Settings className="h-5 w-5 flex-shrink-0" />
          <span className="flex-1">Settings</span>
        </NavLink>
      </nav>

      {/* Footer */}
      <div className="border-t p-4">
        <div className="rounded-lg bg-muted/50 p-3">
          <p className="text-xs font-medium text-foreground">LightTest v2.0</p>
          <p className="text-xs text-muted-foreground mt-1">Powered by LightX</p>
        </div>
      </div>
    </aside>
  );
};
