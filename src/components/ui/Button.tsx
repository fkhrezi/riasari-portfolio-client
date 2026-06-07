import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  target?: "_blank" | "_self";
  rel?: string;
  download?: boolean;
  ariaLabel?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border-professional-accent bg-professional-accent text-white hover:bg-[#1f5b4f]",
  secondary:
    "border-neutral-900 bg-neutral-900 text-white hover:bg-neutral-800",
  outline:
    "border-neutral-300 bg-white text-neutral-900 hover:border-neutral-400 hover:bg-neutral-50",
  ghost:
    "border-transparent bg-transparent text-neutral-700 hover:bg-neutral-100",
};

export function ButtonLink({
  href,
  children,
  icon,
  variant = "primary",
  className,
  target,
  rel,
  download,
  ariaLabel,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      download={download}
      aria-label={ariaLabel}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-sm font-semibold leading-none transition duration-200 focus:outline-none focus:ring-2 focus:ring-professional-accent focus:ring-offset-2",
        variantClasses[variant],
        className,
      )}
    >
      {icon}
      <span>{children}</span>
    </a>
  );
}
