"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MobileShell } from "./MobileShell";
import { BottomNav } from "../navigation/BottomNav";

export function LayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = ["/login", "/register", "/welcome", "/otp"].includes(pathname);
  const isChatDetail = pathname.startsWith("/chat/") && pathname !== "/chat";

  return (
    <MobileShell>
      <main className={`flex-1 flex flex-col ${isChatDetail ? "overflow-hidden" : "overflow-y-auto scrollbar-none scroll-smooth"}`}>
        {children}
      </main>
      {!isAuthPage && !isChatDetail && <BottomNav />}
    </MobileShell>
  );
}
