import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Building2, 
  CreditCard, 
  Users, 
  Ticket, 
  Shield, 
  Settings,
  Globe
} from "lucide-react";
import { cn } from "@/lib/utils";

export function BusinessSidebar() {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/business/dashboard" },
    { icon: Building2, label: "Workspaces", path: "/business/workspaces" },
    { icon: CreditCard, label: "Billing", path: "/business/billing" },
    { icon: Users, label: "Users", path: "/business/users" },
    { icon: Ticket, label: "Support", path: "/business/support" },
    { icon: Shield, label: "Compliance", path: "/business/compliance" },
    { icon: Globe, label: "Global Participants", path: "/business/global-participants" },
    { icon: Settings, label: "Settings", path: "/business/settings" }
  ];

  return (
    <aside className="w-64 border-r bg-card h-screen sticky top-0 flex flex-col">
      <div className="p-6 border-b">
        <Link to="/business/dashboard" className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-secondary" />
          <div>
            <span className="text-lg font-bold block">LightTest</span>
            <span className="text-xs text-muted-foreground">Business Admin</span>
          </div>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t">
        <div className="text-xs text-muted-foreground">
          <p>VAL Admin Console</p>
          <p className="mt-1">v3.1.0</p>
        </div>
      </div>
    </aside>
  );
}
