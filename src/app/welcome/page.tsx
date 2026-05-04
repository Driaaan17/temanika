"use client";

import React from "react";
import Link from "next/link";

export default function WelcomePage() {
  return (
    <div className="relative h-full flex flex-col items-center justify-center p-8 text-center overflow-hidden bg-bg">
      {/* Dynamic Background Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[350px] h-[350px] rounded-full bg-accent/20 blur-[80px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[250px] h-[250px] rounded-full bg-gold/10 blur-[60px] animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />
      
      <div className="relative z-10 flex flex-col items-center max-w-xs animate-in fade-in zoom-in duration-700">
        <div className="w-44 h-36 bg-surface/50 backdrop-blur-2xl border border-border/40 rounded-[40px] flex items-center justify-center text-7xl mb-12 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          🧑‍🤝‍🧑
        </div>
        
        <h1 className="font-lora text-5xl font-bold mb-3 tracking-tighter text-text">
          Tema<span className="text-accent">nika</span>
        </h1>
        
        <p className="text-[14px] text-text-2 leading-relaxed mb-14 px-6 font-medium">
          Teman untuk setiap<br />momen hidupmu
        </p>
        
        <div className="flex flex-col gap-4 w-full">
          <Link href="/register" className="group relative w-full bg-accent text-white font-bold py-4.5 rounded-[22px] text-[15px] shadow-[0_10px_30px_rgba(232,103,58,0.3)] hover:shadow-[0_15px_40px_rgba(232,103,58,0.4)] transition-all active:scale-95 flex items-center justify-center gap-2 overflow-hidden">
            <span className="relative z-10">Mulai Sekarang</span>
            <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          </Link>
          <Link href="/login" className="w-full bg-surface-2/50 backdrop-blur-sm border border-border/50 text-text-2 font-bold py-4.5 rounded-[22px] text-[15px] hover:bg-surface-2 hover:text-text text-center transition-all active:scale-95">
            Sudah punya akun? Masuk
          </Link>
        </div>

      </div>
    </div>

  );
}
