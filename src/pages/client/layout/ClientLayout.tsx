import { Outlet } from "react-router-dom";
import { Header } from "@/components/Header";
import { ClientSidebar } from "./ClientSidebar";

export { ClientLayout };
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

function ClientLayout() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <ClientSidebar />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 overflow-y-auto bg-background p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
