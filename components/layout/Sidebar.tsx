"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants/navigation";
import { Logo } from "./Logo";

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 px-3">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;
        const Icon = item.icon;

        if (item.disabled) {
          return (
            <span
              key={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-btc-muted/50 cursor-not-allowed"
            >
              <Icon size={18} />
              {item.label}
              <span className="ml-auto text-[10px] uppercase tracking-wide">
                Pronto
              </span>
            </span>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
              isActive
                ? "bg-btc-gold/15 text-btc-gold font-medium"
                : "text-btc-muted hover:bg-btc-border/50 hover:text-white"
            }`}
          >
            <Icon size={18} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden lg:flex lg:w-60 lg:shrink-0 lg:flex-col border-r border-btc-border bg-btc-card">
      <div className="flex h-16 items-center border-b border-btc-border px-5">
        <Logo />
      </div>
      <div className="flex-1 py-4">
        <SidebarNav />
      </div>
      <div className="border-t border-btc-border px-5 py-4">
        <p className="text-xs text-btc-muted">CoinGecko Free API</p>
        <p className="text-[10px] text-btc-muted/60 mt-1">Datos cada 60s</p>
      </div>
    </aside>
  );
}
