import { 
  LayoutDashboard, 
  BookOpen, 
  ClipboardList, 
  BarChart3, 
  Settings,
  Database,
  Users,
  Play
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
    badge: null,
  },
  {
    title: "Master Data",
    icon: Database,
    href: "/master-data",
    badge: null,
  },
  {
    title: "QCM Management",
    icon: BookOpen,
    href: "/qcm",
    badge: "12",
  },
  {
    title: "Test Management",
    icon: ClipboardList,
    href: "/tests",
    badge: "3",
  },
  {
    title: "Active Sessions",
    icon: Play,
    href: "/sessions",
    badge: "Live",
    badgeVariant: "destructive" as const,
  },
  {
    title: "Analytics",
    icon: BarChart3,
    href: "/analytics",
    badge: null,
  },
  {
    title: "Participants",
    icon: Users,
    href: "/participants",
    badge: null,
  },
  {
    title: "Settings",
    icon: Settings,
    href: "/settings",
    badge: null,
  },
];

export const Sidebar = () => {
  return (
    <aside className="hidden md:flex w-64 flex-col border-r bg-card">
      <nav className="flex-1 space-y-1 p-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
              "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
            activeClassName="bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            <span className="flex-1">{item.title}</span>
            {item.badge && (
              <Badge variant={item.badgeVariant || "secondary"} className="ml-auto">
                {item.badge}
              </Badge>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t p-4">
        <div className="rounded-lg bg-muted/50 p-3">
          <p className="text-xs font-medium text-foreground">LightTest v1.0</p>
          <p className="text-xs text-muted-foreground mt-1">Powered by LightX</p>
        </div>
      </div>
    </aside>
  );
};
