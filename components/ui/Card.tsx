import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-btc-border bg-btc-card p-4 md:p-5 ${className}`}
    >
      {children}
    </div>
  );
}
