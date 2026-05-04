"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Beranda", icon: "🏠", path: "/" },
  { label: "Cari", icon: "🔍", path: "/search" },
  { label: "Pesanan", icon: "📋", path: "/orders" },
  { label: "Chat", icon: "💬", path: "/chat" },
  { label: "Profil", icon: "👤", path: "/profile" },
];

export const BottomNav = () => {
  const pathname = usePathname();

  return (
    <nav className="h-14 bg-bg/80 backdrop-blur-md border-t border-border/40 flex items-center justify-around z-50 flex-none">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.path;
        return (
          <Link
            key={item.path}
            href={item.path}
            className={`flex flex-col items-center justify-center flex-1 h-full transition-all active:scale-90 ${
              isActive ? "text-accent" : "text-text-3 hover:text-text-2"
            }`}
          >
            <span className={`text-lg mb-0.5 transition-transform ${isActive ? "scale-110" : "opacity-70"}`}>
              {item.icon}
            </span>
            <span className={`text-[9px] font-black uppercase tracking-tighter ${isActive ? "text-accent" : "text-text-3"}`}>
              {item.label}
            </span>
            {isActive && (
              <div className="absolute bottom-0 w-6 h-[3px] bg-accent rounded-t-full shadow-[0_-4px_10px_rgba(232,103,58,0.3)]" />
            )}
          </Link>
        );
      })}
    </nav>
  );




};
