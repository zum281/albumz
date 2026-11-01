import { AppSidebar } from "@/components/app-sidebar/AppSidebar";
import { Boundaries } from "@/components/Boundaries";
import { PlayerHotkeys } from "@/components/PlayerHotkeys";
import { SidebarProvider } from "@/components/ui/sidebar/SidebarProvider";
import { PlayerProvider } from "@/context/player/PlayerProvider";
import { VisualizerProvider } from "@/context/visualizer/VisualizerProvider";
import { Outlet } from "@tanstack/react-router";
import type { FC } from "react";

export const RootRoute: FC = () => {
  return (
    <PlayerProvider>
      <PlayerHotkeys />
      <SidebarProvider>
        <Boundaries
          getResetKey={() => "sidebar"}
          error={() => <div>Sidebar error</div>}
        >
          <AppSidebar />
        </Boundaries>

        <VisualizerProvider>
          <Outlet />
        </VisualizerProvider>
      </SidebarProvider>
    </PlayerProvider>
  );
};
