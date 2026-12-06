"use client";

import { Switch } from "@base-ui/react/switch";
import type { ReactNode } from "react";
import { tv } from "tailwind-variants";

export const toggleVariants = tv({
  slots: {
    root: [
      "group inline-flex cursor-pointer items-center gap-3 font-mono text-xs text-text-secondary transition-colors",
      "has-data-checked:text-accent-green has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50",
    ],
    track: [
      "flex h-[22px] w-10 shrink-0 items-center rounded-full bg-border-primary p-[3px] transition-colors outline-none",
      "data-checked:bg-accent-green",
      "focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-page",
    ],
    thumb: [
      "size-4 rounded-full bg-text-secondary transition-[translate,background-color]",
      "data-checked:translate-x-[18px] data-checked:bg-bg-page",
    ],
  },
});

const { root, track, thumb } = toggleVariants();

export type ToggleProps = Omit<Switch.Root.Props, "children"> & {
  children?: ReactNode;
};

export function Toggle({ className, children, ...props }: ToggleProps) {
  return (
    <label className={root()}>
      <Switch.Root
        className={state => track({ className: typeof className === "function" ? className(state) : className })}
        {...props}
      >
        <Switch.Thumb className={thumb()} />
      </Switch.Root>
      {children}
    </label>
  );
}
