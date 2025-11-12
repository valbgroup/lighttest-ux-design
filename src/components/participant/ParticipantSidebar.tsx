import { Home, BookOpen, BarChart3, Award, Settings, HelpCircle } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { cn } from "@/lib/utils";

const menuItems = [
  { title: "Dashboard", url: "/participant/dashboard", icon: Home },
  { title: "My Test Sessions", url: "/participant/sessions", icon: BookOpen },
  { title: "My Results", url: "/participant/results", icon: BarChart3 },
  { title: "My Certificates", url: "/participant/certificates", icon: Award },
  { title: "Settings", url: "/participant/settings", icon: Settings },
];

const helpMenuItem = { title: "Help", url: "/participant/help", icon: HelpCircle };

export const ParticipantSidebar = () => {
  return (
    <aside className="hidden lg:flex w-64 flex-col border-r bg-card">
      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
          LightTest
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Participant Portal</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.url}
              to={item.url}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all",
                "hover:bg-accent hover:text-accent-foreground"
              )}
              activeClassName="bg-gradient-to-r from-primary/10 to-purple-600/10 text-primary font-medium"
            >
              <Icon className="h-5 w-5" />
              <span>{item.title}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto border-t p-4">
        <NavLink
          to={helpMenuItem.url}
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-lg transition-all",
            "hover:bg-accent hover:text-accent-foreground"
          )}
          activeClassName="bg-gradient-to-r from-primary/10 to-purple-600/10 text-primary font-medium"
        >
          <helpMenuItem.icon className="h-5 w-5" />
          <span>{helpMenuItem.title}</span>
        </NavLink>
      </div>
    </aside>
  );
};
