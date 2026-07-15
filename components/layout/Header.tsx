"use client";

import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

interface HeaderProps {
  onMenuToggle: () => void;
  isMenuOpen: boolean;
}

export function Header({ onMenuToggle, isMenuOpen }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-btc-border bg-btc-card px-4 lg:hidden">
      <button
        onClick={onMenuToggle}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-btc-muted hover:bg-btc-border/50 hover:text-white transition-colors"
        aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
      >
        {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <Logo compact />

      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-btc-gold/20 text-xs font-bold text-btc-gold">
        ₿
      </div>
    </header>
  );
}
