"use client";

import { Button } from "@/components/ui/Button";
import { TIMEFRAMES } from "@/lib/constants/timeframes";

interface ChartTimeframeSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export function ChartTimeframeSelector({
  value,
  onChange,
}: ChartTimeframeSelectorProps) {
  return (
    <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
      {TIMEFRAMES.map((tf) => (
        <Button
          key={tf.value}
          size="sm"
          variant={value === tf.value ? "primary" : "outline"}
          onClick={() => onChange(tf.value)}
          className="shrink-0"
        >
          {tf.label}
        </Button>
      ))}
    </div>
  );
}
