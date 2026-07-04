type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "narrow";
};

export function Container({
  children,
  className = "",
  size = "default",
}: ContainerProps) {
  const maxWidth = size === "narrow" ? "max-w-5xl" : "max-w-7xl";

  return (
    <div
      className={`mx-auto w-full min-w-0 ${maxWidth} px-[3vw] lg:px-20 ${className}`}
    >
      {children}
    </div>
  );
}
