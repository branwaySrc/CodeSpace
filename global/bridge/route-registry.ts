import type { ClickableIconName } from "@/ui/clickable";

export interface RouteEntry {
  id: string;
  path: string;
  title: string;
  icon: ClickableIconName;
  available: boolean;
}

// Register UI navigation metadata here. This does not create Next.js routes.
// Set available to true only after the corresponding page has been implemented.
export const routeRegistry: readonly RouteEntry[] = [
  { id: "discover", path: "/", title: "새로운발견", icon: "compass", available: true },
  { id: "in-app", path: "/in-app", title: "인앱", icon: "app-window", available: false },
  { id: "create", path: "/create", title: "창작", icon: "palette", available: false },
  { id: "work", path: "/work", title: "업무", icon: "briefcase", available: false },
  { id: "develop", path: "/develop", title: "개발", icon: "code", available: false },
  { id: "documents", path: "/documents", title: "문서", icon: "file-text", available: false },
  { id: "categories", path: "/categories", title: "카테고리", icon: "layout-grid", available: false },
  { id: "updates", path: "/updates", title: "업데이트", icon: "refresh-cw", available: false },
];

export function getActiveRoute(pathname: string | null): RouteEntry | undefined {
  if (!pathname) return undefined;

  const path = pathname.replace(/\/+$/, "") || "/";
  return routeRegistry.find((entry) => entry.available && entry.path === path);
}
