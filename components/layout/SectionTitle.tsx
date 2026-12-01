import type { ReactNode } from "react";

const sizes = {
  compact: "text-2xl sm:text-3xl",
  standard: "text-3xl",
  large: "text-3xl sm:text-4xl",
} as const;

export function SectionTitle({
  id,
  children,
  size = "large",
  tone = "teal",
  className = "",
}: {
  id: string;
  children: ReactNode;
  size?: keyof typeof sizes;
  tone?: "teal" | "white";
  className?: string;
}) {
  return (
    <h2 id={id} className={`heading-bar font-display font-bold ${sizes[size]} ${tone === "white" ? "text-white" : "text-teal"} ${className}`}>
      {children}
    </h2>
  );
}
