"use client";

import { useState, type ReactNode } from "react";
import { Clickable, type ClickableIconName } from "@/ui/clickable";

const menuItems = [
  { id: "discover", label: "새로운발견", icon: "compass" },
  { id: "in-app", label: "인앱", icon: "app-window" },
  { id: "create", label: "창작", icon: "palette" },
  { id: "work", label: "업무", icon: "briefcase" },
  { id: "develop", label: "개발", icon: "code" },
  { id: "documents", label: "문서", icon: "file-text" },
  { id: "categories", label: "카테고리", icon: "layout-grid" },
  { id: "updates", label: "업데이트", icon: "refresh-cw" },
] as const satisfies readonly {
  id: string;
  label: string;
  icon: ClickableIconName;
}[];

type MenuId = (typeof menuItems)[number]["id"];

interface SidebarProps {
  children?: ReactNode;
}

export function Sidebar({ children }: SidebarProps) {
  // Selection is local until the corresponding routes are defined.
  const [selected, setSelected] = useState<MenuId>("discover");

  return (
    <aside className="w-full shrink-0 border-b border-border bg-surface px-3 py-3 md:sticky md:top-0 md:h-dvh md:w-56 md:overflow-y-auto md:border-r md:border-b-0">
      {children != null && <div className="mb-3">{children}</div>}
      <nav aria-label="서비스 메뉴">
        <ul className="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
          {menuItems.map(({ id, label, icon }) => {
            const isSelected = selected === id;

            return (
              <li key={id} className="shrink-0">
                <Clickable.Button
                  icon={icon}
                  textSize="xl"
                  aria-pressed={isSelected}
                  onClick={() => setSelected(id)}
                  className={
                    "w-full justify-start! gap-3! rounded-lg! min-h-10! px-3! py-1.5! text-left whitespace-nowrap " +
                    (isSelected
                      ? "bg-accent-muted! text-accent!"
                      : "bg-transparent! hover:bg-elevated!")
                  }
                >
                  {label}
                </Clickable.Button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
