import { Outlet } from "react-router-dom";
import { BusinessSidebar } from "./BusinessSidebar";
import { BusinessHeader } from "./BusinessHeader";

export function BusinessLayout() {
  return (
    <div className="flex min-h-screen">
      <BusinessSidebar />
      <div className="flex-1 flex flex-col">
        <BusinessHeader />
        <main className="flex-1 overflow-y-auto bg-background p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
