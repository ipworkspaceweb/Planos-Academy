type SectionLabelProps = {
  label: string;
  variant?: "green" | "white";
};

export function SectionLabel({ label, variant = "green" }: SectionLabelProps) {
  const isWhite = variant === "white";

  return (
    <div className="mb-2 flex min-w-0 items-center gap-2.5 sm:mb-3 sm:gap-3 lg:mb-4 lg:gap-4">
      <span
        className={`h-1.5 w-10 shrink-0 sm:h-2 sm:w-12 lg:w-[72px] ${isWhite ? "bg-white" : "bg-brand-green"}`}
      />
      <span
        className={`text-xs font-bold tracking-wide sm:text-sm lg:text-lg ${isWhite ? "text-white" : "text-brand-green"}`}
      >
        {label}
      </span>
    </div>
  );
}

export function SectionTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`text-xl leading-snug sm:text-2xl sm:leading-tight lg:text-[34px] ${className}`}
    >
      {children}
    </h2>
  );
}

export function SectionText({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-sm leading-relaxed sm:text-base lg:text-lg ${className}`}
    >
      {children}
    </p>
  );
}
