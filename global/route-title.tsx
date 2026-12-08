"use client";

import { usePathname } from "next/navigation";
import { getActiveRoute } from "@/global/bridge/route-registry";

export function RouteTitle() {
  const route = getActiveRoute(usePathname());

  if (!route) return null;

  return (
    <header className="mx-auto w-full max-w-4xl px-6 pt-8 pb-2 text-foreground">
      <h1 className="text-3xl font-semibold tracking-tight">{route.title}</h1>
    </header>
  );
}
