import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const variants = {
  primary:
    "bg-ink text-white shadow-card hover:bg-ink/90 hover:-translate-y-0.5",
  secondary:
    "border border-ink/10 bg-white/85 text-ink hover:bg-white hover:-translate-y-0.5",
  ghost:
    "text-ink hover:bg-white/70 border border-transparent hover:border-white/70",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-300",
        variants[variant],
        className,
      )}
    >
      {children}
      {variant === "primary" ? <ArrowRight className="h-4 w-4" /> : null}
    </Link>
  );
}
