"use client";

import { DynamicIcon } from "lucide-react/dynamic";
import type { ComponentProps } from "react";

export type ClickableIconName = ComponentProps<typeof DynamicIcon>["name"];

/** Decorative icon; the clickable element supplies the accessible name. */
export function ClickableIcon({ name }: { name: ClickableIconName }) {
  return (
    <span aria-hidden="true" className="inline-flex size-[1em] shrink-0">
      <DynamicIcon
        name={name}
        className="size-full"
        strokeWidth={2}
        aria-hidden="true"
        focusable="false"
      />
    </span>
  );
}
