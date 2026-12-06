import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const buttonVariants = tv({
  base: [
    "inline-flex cursor-pointer items-center justify-center gap-2 font-mono whitespace-nowrap",
    "transition-colors outline-none",
    "focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg-page",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  variants: {
    variant: {
      primary: "bg-accent-green px-6 py-2.5 text-[13px] font-medium text-[#0A0A0A] hover:bg-accent-green/90",
      secondary: "border border-border-primary px-4 py-2 text-xs text-text-primary hover:bg-bg-elevated",
      link: "border border-border-primary px-3 py-1.5 text-xs text-text-secondary hover:text-text-primary",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

export type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

export function Button({ variant, className, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, className })}
      {...props}
    />
  );
}
