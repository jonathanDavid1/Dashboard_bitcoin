"use client";

import { useEffect } from "react";
import { SidebarNav } from "./Sidebar";
import { Logo } from "./Logo";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 flex h-full w-72 flex-col border-r border-btc-border bg-btc-card transition-transform duration-300 lg:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-btc-border px-4">
          <Logo />
        </div>
        <div className="flex-1 py-4" onClick={onClose}>
          <SidebarNav />
        </div>
        <div className="border-t border-btc-border px-5 py-4">
          <p className="text-xs text-btc-muted">CoinGecko Free API</p>
          <p className="text-[10px] text-btc-muted/60 mt-1">Datos cada 60s</p>
        </div>
      </aside>
    </>
  );
}
