import { Bitcoin, BarChart3, TrendingUp } from "lucide-react";
import type { NavItem } from "@/types/navigation";

export const NAV_ITEMS: NavItem[] = [
  { label: "Bitcoin", href: "/", icon: Bitcoin },
  { label: "Mercado", href: "/mercado", icon: BarChart3, disabled: true },
  { label: "Análisis", href: "/analisis", icon: TrendingUp, disabled: true },
];
