"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Clickable } from "@/ui/clickable";
import { getActiveRoute, routeRegistry } from "@/global/bridge/route-registry";

interface SidebarProps {
  children?: ReactNode;
}

const menuStyle =
  "w-full justify-start! gap-3! rounded-lg! min-h-10! px-3! py-1.5! text-left whitespace-nowrap ";

export function Sidebar({ children }: SidebarProps) {
  const activeRoute = getActiveRoute(usePathname());

  return (
    <aside className="w-full shrink-0 border-b border-border bg-surface px-3 py-3 md:sticky md:flex md:flex-col md:top-0 md:h-dvh md:w-56 md:overflow-y-auto md:border-r md:border-b-0">
      {children != null && <div className="mb-3 shrink-0">{children}</div>}
      <nav aria-label="서비스 메뉴" className="shrink-0">
        <ul className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
          {routeRegistry.map(({ id, path, title, icon, available }) => {
            const isSelected = activeRoute?.id === id;

            return (
              <li key={id} className="shrink-0">
                {available ? (
                  <Clickable.Link
                    href={path}
                    icon={icon}
                    textSize="xl"
                    aria-current={isSelected ? "page" : undefined}
                    className={
                      menuStyle +
                      "no-underline! " +
                      (isSelected
                        ? "bg-accent-muted! text-accent!"
                        : "bg-transparent! hover:bg-elevated!")
                    }
                  >
                    {title}
                  </Clickable.Link>
                ) : (
                  <Clickable.Button
                    disabled
                    icon={icon}
                    textSize="xl"
                    title="준비 중"
                    className={menuStyle + "bg-transparent! text-muted! disabled:opacity-100!"}
                  >
                    {title}
                  </Clickable.Button>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <div
        role="group"
        aria-label="서비스 후원 및 협업"
        className="mt-3 shrink-0 pt-3 md:mt-auto"
      >
        <div className="grid grid-cols-2 gap-2 border-t border-border pt-3 md:grid-cols-1">
          <Clickable.Button
            icon="coffee"
            textSize="base"
            disabled
            title="준비 중"
            className="w-full rounded-lg! bg-elevated! text-muted! disabled:opacity-100! min-h-10! px-3! py-1.5!"
          >
            커피사주기
          </Clickable.Button>
          <Clickable.Button
            icon="handshake"
            textSize="base"
            disabled
            title="준비 중"
            className="w-full rounded-lg! bg-elevated! text-muted! disabled:opacity-100! min-h-10! px-3! py-1.5!"
          >
            협업제안
          </Clickable.Button>
        </div>
      </div>
    </aside>
  );
}
