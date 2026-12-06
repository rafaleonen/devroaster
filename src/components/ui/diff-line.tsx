import type { ComponentProps } from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const diffLineVariants = tv({
  slots: {
    root: "flex gap-2 px-4 py-2 font-mono text-[13px] whitespace-pre",
    prefix: "w-2 shrink-0 select-none",
    code: "min-w-0",
  },
  variants: {
    variant: {
      added: { root: "bg-diff-added", prefix: "text-accent-green", code: "text-text-primary" },
      removed: { root: "bg-diff-removed", prefix: "text-accent-red", code: "text-text-secondary" },
      context: { prefix: "text-text-tertiary", code: "text-text-secondary" },
    },
  },
  defaultVariants: {
    variant: "context",
  },
});

const prefixes = {
  added: "+",
  removed: "-",
  context: " ",
} as const;

export type DiffLineProps = ComponentProps<"div"> & VariantProps<typeof diffLineVariants>;

export function DiffLine({ variant = "context", className, children, ...props }: DiffLineProps) {
  const { root, prefix, code } = diffLineVariants({ variant });

  return (
    <div className={root({ className })} {...props}>
      <span aria-hidden className={prefix()}>{prefixes[variant]}</span>
      <code className={code()}>{children}</code>
    </div>
  );
}
