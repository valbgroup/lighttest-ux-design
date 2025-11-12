import { useState } from "react";
import { useLocation } from "react-router-dom";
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
  History,
  HelpCircle
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useUserProfile } from "@/contexts/UserProfileContext";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function ClientSidebar() {
  const { state } = useSidebar();
  const { profile } = useUserProfile();
  const location = useLocation();
  const currentPath = location.pathname;

  const collapsed = state === "collapsed";

  const [standardTestsOpen, setStandardTestsOpen] = useState(
    currentPath.includes("/tests/standard")
  );
  const [recruitmentTestsOpen, setRecruitmentTestsOpen] = useState(
    currentPath.includes("/tests/recruitment")
  );
  const [workspaceOpen, setWorkspaceOpen] = useState(
    currentPath.includes("/workspace")
  );

  const showRecruitmentTests = profile === "Professional";

  return (
    <Sidebar collapsible="icon" className={cn(collapsed ? "w-14" : "w-64")}>
      <SidebarContent>
        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className={collapsed ? "sr-only" : ""}>
            Main Menu
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {/* Dashboard */}
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink 
                    to="/client/dashboard"
                    className="hover:bg-muted/50"
                    activeClassName="bg-primary/10 text-primary font-medium"
                  >
                    <LayoutDashboard className="h-5 w-5" />
                    {!collapsed && <span>Dashboard</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* Master Data */}
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink 
                    to="/client/master-data"
                    className="hover:bg-muted/50"
                    activeClassName="bg-primary/10 text-primary font-medium"
                  >
                    <Database className="h-5 w-5" />
                    {!collapsed && <span>Master Data</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* QCM Management */}
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink 
                    to="/client/qcm"
                    className="hover:bg-muted/50"
                    activeClassName="bg-primary/10 text-primary font-medium"
                  >
                    <BookOpen className="h-5 w-5" />
                    {!collapsed && (
                      <>
                        <span>QCM Management</span>
                        <Badge variant="secondary" className="ml-auto">12</Badge>
                      </>
                    )}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* Standard Tests */}
              <Collapsible
                open={standardTestsOpen}
                onOpenChange={setStandardTestsOpen}
                className="group/collapsible"
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                      <GraduationCap className="h-5 w-5" />
                      {!collapsed && <span>Standard Tests</span>}
                      {!collapsed && (
                        <ChevronDown className={cn(
                          "ml-auto h-4 w-4 transition-transform",
                          standardTestsOpen && "rotate-180"
                        )} />
                      )}
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton asChild>
                          <NavLink 
                            to="/client/tests/standard"
                            activeClassName="bg-primary/10 text-primary font-medium"
                          >
                            <TestTube className="h-4 w-4" />
                            {!collapsed && <span>Test Management</span>}
                          </NavLink>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton asChild>
                          <NavLink 
                            to="/client/tests/standard/sessions"
                            activeClassName="bg-primary/10 text-primary font-medium"
                          >
                            <CalendarClock className="h-4 w-4" />
                            {!collapsed && <span>Session Management</span>}
                          </NavLink>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton asChild>
                          <NavLink 
                            to="/client/tests/standard/participants"
                            activeClassName="bg-primary/10 text-primary font-medium"
                          >
                            <Users className="h-4 w-4" />
                            {!collapsed && <span>Participant Management</span>}
                          </NavLink>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>

              {/* Recruitment Tests - Only for Professional */}
              {showRecruitmentTests && (
                <Collapsible
                  open={recruitmentTestsOpen}
                  onOpenChange={setRecruitmentTestsOpen}
                  className="group/collapsible"
                >
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton>
                        <Briefcase className="h-5 w-5" />
                        {!collapsed && <span>Recruitment Tests</span>}
                        {!collapsed && (
                          <ChevronDown className={cn(
                            "ml-auto h-4 w-4 transition-transform",
                            recruitmentTestsOpen && "rotate-180"
                          )} />
                        )}
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton asChild>
                            <NavLink 
                              to="/client/tests/recruitment"
                              activeClassName="bg-primary/10 text-primary font-medium"
                            >
                              <TestTube className="h-4 w-4" />
                              {!collapsed && <span>Test Management</span>}
                            </NavLink>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton asChild>
                            <NavLink 
                              to="/client/tests/recruitment/sessions"
                              activeClassName="bg-primary/10 text-primary font-medium"
                            >
                              <CalendarClock className="h-4 w-4" />
                              {!collapsed && <span>Session Management</span>}
                            </NavLink>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton asChild>
                            <NavLink 
                              to="/client/tests/recruitment/participants"
                              activeClassName="bg-primary/10 text-primary font-medium"
                            >
                              <Users className="h-4 w-4" />
                              {!collapsed && <span>Participant Management</span>}
                            </NavLink>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              )}

              {/* Analytics */}
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink 
                    to="/client/analytics"
                    className="hover:bg-muted/50"
                    activeClassName="bg-primary/10 text-primary font-medium"
                  >
                    <BarChart3 className="h-5 w-5" />
                    {!collapsed && <span>Analytics</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* Participants Tickets */}
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink 
                    to="/client/participants-tickets"
                    className="hover:bg-muted/50"
                    activeClassName="bg-primary/10 text-primary font-medium"
                  >
                    <ClipboardList className="h-5 w-5" />
                    {!collapsed && <span>Participants Tickets</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>

              {/* Workspace */}
              <Collapsible
                open={workspaceOpen}
                onOpenChange={setWorkspaceOpen}
                className="group/collapsible"
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                      <Building2 className="h-5 w-5" />
                      {!collapsed && <span>Workspace</span>}
                      {!collapsed && (
                        <ChevronDown className={cn(
                          "ml-auto h-4 w-4 transition-transform",
                          workspaceOpen && "rotate-180"
                        )} />
                      )}
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton asChild>
                          <NavLink 
                            to="/client/workspace/team"
                            activeClassName="bg-primary/10 text-primary font-medium"
                          >
                            <Users className="h-4 w-4" />
                            {!collapsed && <span>Team</span>}
                          </NavLink>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton asChild>
                          <NavLink 
                            to="/client/workspace/participants"
                            activeClassName="bg-primary/10 text-primary font-medium"
                          >
                            <ClipboardList className="h-4 w-4" />
                            {!collapsed && <span>Registered</span>}
                          </NavLink>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton asChild>
                          <NavLink 
                            to="/client/workspace/settings"
                            activeClassName="bg-primary/10 text-primary font-medium"
                          >
                            <Settings className="h-4 w-4" />
                            {!collapsed && <span>Settings</span>}
                          </NavLink>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton asChild>
                          <NavLink 
                            to="/client/workspace/log"
                            activeClassName="bg-primary/10 text-primary font-medium"
                          >
                            <History className="h-4 w-4" />
                            {!collapsed && <span>Log</span>}
                          </NavLink>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Help Menu (Bottom) */}
      <SidebarGroup className="mt-auto">
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <NavLink 
                  to="/client/help"
                  className="hover:bg-muted/50"
                  activeClassName="bg-primary/10 text-primary font-medium"
                >
                  <HelpCircle className="h-5 w-5" />
                  {!collapsed && <span>Help</span>}
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      {/* Footer */}
      {!collapsed && (
        <div className="border-t p-4">
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-xs font-medium text-foreground">LightTest v2.6</p>
            <p className="text-xs text-muted-foreground mt-1">Powered by LightX</p>
          </div>
        </div>
      )}
    </Sidebar>
  );
}
