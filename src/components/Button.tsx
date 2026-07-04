import { ChevronRight } from "lucide-react";
import Link from "next/link";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "blue" | "outline";
  className?: string;
};

const variants = {
  primary: "bg-brand-green text-white hover:bg-brand-green/90",
  blue: "bg-brand-blue text-white hover:bg-brand-blue/90",
  outline: "bg-white text-brand-green hover:bg-white/90",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`box-border inline-flex min-h-11 w-full max-w-full min-w-0 items-center justify-between gap-2 rounded-[10px] px-3 py-2.5 text-xs font-bold transition-colors lg:min-h-[49px] lg:w-auto lg:gap-3 lg:px-5 lg:text-base ${variants[variant]} ${className}`}
    >
      <span className="min-w-0 flex-1 text-left leading-snug">{children}</span>
      <ChevronRight className="size-4 shrink-0 lg:size-5" aria-hidden />
    </Link>
  );
}
