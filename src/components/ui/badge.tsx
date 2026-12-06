import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const badgeVariants = tv({
  slots: {
    root: "inline-flex items-center gap-2 font-mono",
    dot: "size-2 shrink-0 rounded-full",
  },
  variants: {
    variant: {
      critical: { root: "text-accent-red", dot: "bg-accent-red" },
      warning: { root: "text-accent-amber", dot: "bg-accent-amber" },
      good: { root: "text-accent-green", dot: "bg-accent-green" },
    },
    size: {
      sm: { root: "text-xs" },
      md: { root: "text-[13px]" },
    },
  },
  defaultVariants: {
    variant: "good",
    size: "sm",
  },
});

export type BadgeProps = ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

export function Badge({ variant, size, className, children, ...props }: BadgeProps) {
  const { root, dot } = badgeVariants({ variant, size });

  return (
    <span className={root({ className })} {...props}>
      <span aria-hidden className={dot()} />
      {children}
    </span>
  );
}
