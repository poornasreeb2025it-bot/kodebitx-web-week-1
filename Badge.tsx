import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  variant?: "green" | "soft";
};

export default function Badge({ children, variant = "green" }: BadgeProps) {
  return <span className={`badge badge-${variant}`}>{children}</span>;
}
