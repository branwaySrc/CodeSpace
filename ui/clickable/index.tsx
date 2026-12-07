import NextLink from "next/link";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { ClickableIcon, type ClickableIconName } from "./icon";

export type ClickableTextSize = "xs" | "sm" | "base" | "lg" | "xl";

export type ClickableCommonProps = {
  /** Controls font size, icon size and, for Button, padding. */
  textSize?: ClickableTextSize;
  /** Lucide icon name, e.g. "plus" or "arrow-right". */
  icon?: ClickableIconName;
  /** Icon position relative to the label. Defaults to left. */
  iconPosition?: "left" | "right";
};

export type ClickableButtonProps = ComponentPropsWithRef<"button"> &
  ClickableCommonProps;
export type ClickableTextProps = ClickableButtonProps;
export type ClickableLinkProps = ComponentPropsWithRef<typeof NextLink> &
  ClickableCommonProps;

const textSizes: Record<ClickableTextSize, string> = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
};

const buttonSizes: Record<ClickableTextSize, string> = {
  xs: "min-h-7 px-3 py-1",
  sm: "min-h-9 px-4 py-2",
  base: "min-h-11 px-5 py-2.5",
  lg: "min-h-12 px-6 py-3",
  xl: "min-h-14 px-7 py-3.5",
};

const common =
  "inline-flex items-center justify-center gap-[0.4em] align-middle font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none";
const disabled = "disabled:cursor-not-allowed disabled:opacity-50";
const textStyle = "p-0 text-foreground underline underline-offset-4";

function classes(...values: (string | undefined)[]) {
  return values.filter(Boolean).join(" ");
}

function Content({
  children,
  icon,
  iconPosition = "left",
}: Pick<ClickableCommonProps, "icon" | "iconPosition"> & {
  children?: ReactNode;
}) {
  return (
    <>
      {icon && iconPosition === "left" && <ClickableIcon name={icon} />}
      {children}
      {icon && iconPosition === "right" && <ClickableIcon name={icon} />}
    </>
  );
}

/** Use for a visible, padded action with native button semantics. */
function Button({
  textSize = "sm",
  icon,
  iconPosition = "left",
  type = "button",
  className,
  children,
  ...props
}: ClickableButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={classes(
        common,
        disabled,
        "cursor-pointer rounded-full bg-surface text-foreground enabled:hover:bg-accent-muted enabled:active:bg-elevated",
        textSizes[textSize],
        buttonSizes[textSize],
        className,
      )}
    >
      <Content icon={icon} iconPosition={iconPosition}>{children}</Content>
    </button>
  );
}

/** Use for a lightweight inline action, not for navigation. */
function Text({
  textSize = "sm",
  icon,
  iconPosition = "left",
  type = "button",
  className,
  children,
  ...props
}: ClickableTextProps) {
  return (
    <button
      {...props}
      type={type}
      className={classes(
        common,
        disabled,
        textStyle,
        "cursor-pointer enabled:hover:text-accent focus-visible:text-accent",
        textSizes[textSize],
        className,
      )}
    >
      <Content icon={icon} iconPosition={iconPosition}>{children}</Content>
    </button>
  );
}

/** Use for navigation; forwards Next.js Link and anchor props unchanged. */
function Link({
  textSize = "sm",
  icon,
  iconPosition = "left",
  className,
  children,
  ...props
}: ClickableLinkProps) {
  return (
    <NextLink
      {...props}
      className={classes(
        common,
        textStyle,
        "hover:text-accent focus-visible:text-accent",
        textSizes[textSize],
        className,
      )}
    >
      <Content icon={icon} iconPosition={iconPosition}>{children}</Content>
    </NextLink>
  );
}

export const Clickable = { Button, Text, Link } as const;
export type { ClickableIconName } from "./icon";
