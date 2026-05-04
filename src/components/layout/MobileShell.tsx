"use client";

import React from "react";

export const MobileShell = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex justify-center min-h-screen bg-bg">
      <div className="relative w-full max-w-[480px] h-[100dvh] bg-bg flex flex-col shadow-2xl overflow-hidden border-x border-border/20">
        {children}
      </div>
    </div>
  );
};






