import type { ReactNode } from "react";

interface MetricsGridProps {
  children: ReactNode;
}

export function MetricsGrid({ children }: MetricsGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
      {children}
    </div>
  );
}
