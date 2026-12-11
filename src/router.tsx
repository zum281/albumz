import { ErrorLargeWithRetry } from "@/components/errors/ErrorLargeWithRetry";
import { Home } from "@/routes/Home";
import { RootRoute } from "@/routes/root";
import {
  createRootRoute,
  createRoute,
  createRouter,
  lazyRouteComponent,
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
  component: lazyRouteComponent(() => import("@/routes/Statz"), "Statz"),
  errorComponent: ErrorLargeWithRetry,
});

const settings = createRoute({
  getParentRoute: () => rootRoute,
  path: "/settings",
  component: lazyRouteComponent(() => import("@/routes/Settings"), "Settings"),
  errorComponent: ErrorLargeWithRetry,
});

const player = createRoute({
  getParentRoute: () => rootRoute,
  path: "/player",
  component: lazyRouteComponent(() => import("@/routes/Player"), "Player"),
  errorComponent: ErrorLargeWithRetry,
});

const routeTree = rootRoute.addChildren([home, statz, settings, player]);

export const router = createRouter({ routeTree });
