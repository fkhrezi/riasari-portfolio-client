import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  const hasPaddingClass = /\bp[trblxy]?-\[?\d/.test(className ?? "");

  return (
    <div
      className={cn(
        "rounded-lg border border-neutral-200 bg-white shadow-sm transition duration-200 hover:border-neutral-300 hover:shadow-soft",
        hasPaddingClass ? undefined : "p-5",
        className,
      )}
      {...props}
    />
  );
}
