import type { ComponentProps } from "react";
import { tv } from "tailwind-variants";

export const cardVariants = tv({
  slots: {
    root: "flex flex-col gap-3 border border-border-primary p-5 font-mono",
    header: "flex items-center gap-2",
    title: "text-[13px] font-normal text-text-primary",
    description: "font-secondary text-xs leading-normal text-text-secondary",
  },
});

const { root, header, title, description } = cardVariants();

export type CardProps = ComponentProps<"div">;

export function Card({ className, ...props }: CardProps) {
  return <div className={root({ className })} {...props} />;
}

export type CardHeaderProps = ComponentProps<"div">;

export function CardHeader({ className, ...props }: CardHeaderProps) {
  return <div className={header({ className })} {...props} />;
}

export type CardTitleProps = ComponentProps<"h3">;

export function CardTitle({ className, ...props }: CardTitleProps) {
  return <h3 className={title({ className })} {...props} />;
}

export type CardDescriptionProps = ComponentProps<"p">;

export function CardDescription({ className, ...props }: CardDescriptionProps) {
  return <p className={description({ className })} {...props} />;
}
