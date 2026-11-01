import { ErrorLargeWithRetry } from "@/components/errors/ErrorLargeWithRetry";
import { Home } from "@/routes/Home";
import { Player } from "@/routes/Player";
import { RootRoute } from "@/routes/root";
import { Settings } from "@/routes/Settings";
import { Statz } from "@/routes/Statz";
import {
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

export const rootRoute = createRootRoute({
  component: RootRoute,
  errorComponent: ErrorLargeWithRetry,
});

const home = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
  errorComponent: ErrorLargeWithRetry,
});

const statz = createRoute({
  getParentRoute: () => rootRoute,
  path: "/statz",
  component: Statz,
  errorComponent: ErrorLargeWithRetry,
});

const settings = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: Settings,
  errorComponent: ErrorLargeWithRetry,
});

const player = createRoute({
  getParentRoute: () => rootRoute,
  path: "/player",
  component: Player,
  errorComponent: ErrorLargeWithRetry,
});

const routeTree = rootRoute.addChildren([home, statz, settings, player]);

export const router = createRouter({ routeTree });
