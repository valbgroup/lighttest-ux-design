import { Outlet } from "react-router-dom";
import { ParticipantSidebar } from "./ParticipantSidebar";
import { ParticipantHeader } from "./ParticipantHeader";

export const ParticipantLayout = () => {
  return (
    <div className="flex h-screen w-full overflow-hidden">
      <ParticipantSidebar />
      
      <div className="flex flex-1 flex-col overflow-hidden">
        <ParticipantHeader />
        
        <main className="flex-1 overflow-y-auto bg-background p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
