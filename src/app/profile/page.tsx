"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";

export default function ProfilePage() {
  const router = useRouter();
  const { user, logout, orders, updateVerificationStatus } = useAppContext();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const isVerified = user?.verificationStatus === "verified";
  const isPending = user?.verificationStatus === "pending";

  interface MenuItem {
    icon: string;
    label: string;
    onClick?: () => void;
    bg?: string;
    color?: string;
  }

  const MENU_GROUPS: { title: string; items: MenuItem[] }[] = [
    {
      title: "Akun",
      items: [
        { icon: "📝", label: "Edit Profil", onClick: () => router.push("/profile/edit") },
        { icon: "📜", label: "Riwayat Pesanan", onClick: () => router.push("/orders") },
        { icon: "💳", label: "Metode Pembayaran", onClick: () => router.push("/profile/payment") },
        { icon: "🛡️", label: "Privasi & Keamanan", onClick: () => router.push("/profile/security") },
      ]
    },
    {
      title: "Lainnya",
      items: [
        { icon: "🌟", label: "Beri Rating Temanika", onClick: () => router.push("/profile/app-rating") },
        { icon: "❓", label: "Pusat Bantuan", onClick: () => router.push("/profile/help") },
        { icon: "🚪", label: "Keluar", onClick: handleLogout, color: "text-red-500", bg: "bg-red-500/10" },
      ]
    },
    {
      title: "Informasi",
      items: [
        { icon: "📜", label: "Ketentuan Layanan", onClick: () => router.push("/legal/terms") },
        { icon: "🔒", label: "Kebijakan Privasi", onClick: () => router.push("/legal/privacy") },
      ]
    }
  ];

  const ratedOrders = orders.filter(o => o.rating && o.rating > 0);
  const averageRating = ratedOrders.length > 0 
    ? (ratedOrders.reduce((sum, o) => sum + (o.rating || 0), 0) / ratedOrders.length).toFixed(1)
    : "5.0";

  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="p-5 flex flex-col items-center border-b border-border bg-surface-2/30">
        <div className="relative">
          <div className="w-18 h-18 rounded-[28px] bg-accent/15 border border-accent/30 flex items-center justify-center text-4xl mb-3 shadow-lg">
            👤
          </div>
          {isVerified && (
            <div className="absolute bottom-3 right-0 w-6 h-6 bg-sage rounded-full border-2 border-bg flex items-center justify-center text-[8px] text-white font-bold">✓</div>
          )}
        </div>
        <div className="flex items-center gap-2 mb-0.5">
          <h1 className="font-lora text-lg font-bold">{user?.name || "Pengguna"}</h1>
          {isVerified && <span className="text-[10px] text-sage font-black uppercase tracking-widest bg-sage/10 px-1.5 py-0.5 rounded-md">Verified</span>}
        </div>
        <p className="text-[11px] text-text-3 mb-4 font-medium tracking-tight">{user?.email || "Belum login"}</p>
        
        {user && !isVerified && !isPending && (
          <button 
            onClick={() => router.push("/profile/verify")}
            className="w-full max-w-[160px] bg-accent/10 border border-accent/20 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest text-accent active:scale-95 transition-all mb-4"
          >
            Verifikasi Akun ✨
          </button>
        )}

        {isPending && (
          <div className="flex flex-col items-center gap-2 mb-4">
            <span className="bg-gold/10 text-gold text-[9px] font-black uppercase tracking-[2px] py-2 px-6 rounded-xl border border-gold/20">
              ⏳ Menunggu Verifikasi Staff
            </span>
            <button 
              onClick={() => updateVerificationStatus("verified")}
              className="text-[8px] text-text-3 opacity-20 hover:opacity-100"
            >
              (Simulasi Setujui Staff)
            </button>
          </div>
        )}

        {user && (
          <div className="flex gap-2.5 w-full max-w-[260px]">
            <Link href="/orders" className="flex-1 bg-surface-2/50 border border-border/50 rounded-xl p-2.5 text-center active:scale-95 transition-all">
              <span className="block text-base font-black">{orders.length}</span>
              <span className="text-[9px] text-text-3 font-bold uppercase tracking-wider">Sesi</span>
            </Link>
            <div className="flex-1 bg-surface-2/50 border border-border/50 rounded-xl p-2.5 text-center">
              <span className="block text-base font-black text-gold">{averageRating}</span>
              <span className="text-[9px] text-text-3 font-bold uppercase tracking-wider">Rating</span>
            </div>
          </div>
        )}
      </header>

      {/* Menus */}
      <div className="p-4 flex flex-col gap-6 mb-10">
        {MENU_GROUPS.map((group) => (
          <section key={group.title}>
            <h2 className="text-[10px] font-black uppercase tracking-[2px] text-text-3 mb-3 px-1 opacity-60">{group.title}</h2>
            <div className="flex flex-col bg-surface-2/30 rounded-2xl border border-border/40 overflow-hidden">
              {group.items.map((item) => (
                <div
                  key={item.label}
                  onClick={item.onClick}
                  className="flex items-center gap-3.5 px-4 py-3 border-b border-border/30 last:border-0 cursor-pointer group active:bg-surface-3 transition-colors"
                >
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm ${item.bg || "bg-surface-3"} group-hover:scale-105 transition-transform`}>
                    {item.icon}
                  </div>
                  <span className={`flex-1 text-[12px] font-bold ${item.color || "text-text"}`}>{item.label}</span>
                  <span className="text-text-3 text-xs group-hover:translate-x-0.5 transition-transform">›</span>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="mt-4 pb-12 text-center flex flex-col items-center gap-1">
          <p className="text-[10px] font-black text-text-3 opacity-30 uppercase tracking-[2px]">Temanika Indonesia</p>
          <p className="text-[9px] font-medium text-text-3 opacity-20">Copyright © 2026. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
