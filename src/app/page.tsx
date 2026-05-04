"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { Friend } from "@/data/friends";
import { useAppContext } from "@/context/AppContext";

const CATEGORIES = [
  { label: "Temani Nyore", icon: "🌅" },
  { label: "Antar Pulang", icon: "🚶" },
  { label: "Bersihkan", icon: "🧹" },
  { label: "Ngobrol", icon: "☕" },
  { label: "Jaga Kucing", icon: "🐱" },
  { label: "Antre Tiket", icon: "🎫" },
];

export default function Home() {
  const { user, updateLocation } = useAppContext();
  const [popularFriends, setPopularFriends] = React.useState<Friend[]>([]);
  const [isLocationModalOpen, setIsLocationModalOpen] = React.useState(false);

  const CITIES = ["Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi"];

  React.useEffect(() => {
    const loc = user?.location || "Jakarta";
    fetch(`/api/friends?location=${loc}`)
      .then(res => res.json())
      .then(data => setPopularFriends(data.slice(0, 5)));
  }, [user?.location]);

  const greeting = useMemo(() => {
    // ... same as before ...
    const hour = new Date().getHours();
    if (hour < 11) return "Selamat pagi, 🌅";
    if (hour < 15) return "Selamat siang, ☀️";
    if (hour < 19) return "Selamat sore, 🌇";
    return "Selamat malam, 🌙";
  }, []);

  return (
    <div className="flex flex-col gap-6 pb-20">
      {/* Header */}
      <header className="px-6 pt-5 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-[11px] text-text-3 mb-0.5 font-bold uppercase tracking-wider opacity-60">{greeting}</p>
            <h1 className="font-lora text-2xl font-bold tracking-tight">{user?.name || "Temanika"}</h1>
          </div>
          <Link href="/profile" className="w-10 h-10 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-sm shadow-lg active:scale-90 transition-transform">
            👤
          </Link>
        </div>

        <button 
          onClick={() => setIsLocationModalOpen(true)}
          className="flex items-center gap-2 bg-surface-2/30 border border-border/30 rounded-xl px-3.5 py-2 w-fit active:scale-95 transition-all shadow-sm group"
        >
          <span className="text-[14px]">📍</span>
          <span className="text-[11px] font-black uppercase tracking-widest text-text-3 group-hover:text-accent transition-colors">
            {user?.location || "Jakarta"}, ID
          </span>
          <span className="text-[9px] opacity-30 group-hover:translate-y-0.5 transition-transform">▼</span>
        </button>
      </header>

      {/* Location Modal */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center p-4">
          <div className="absolute inset-0 bg-bg/80 backdrop-blur-sm" onClick={() => setIsLocationModalOpen(false)} />
          <div className="relative w-full max-w-[400px] bg-surface-2 border border-border/50 rounded-[32px] p-6 shadow-2xl animate-in slide-in-from-bottom-10 duration-300">
            <div className="w-12 h-1.5 bg-border/40 rounded-full mx-auto mb-6" />
            <h3 className="text-[16px] font-black mb-6 tracking-tight">Pilih Lokasi</h3>
            <div className="flex flex-col gap-2">
              {CITIES.map((city) => (
                <button
                  key={city}
                  onClick={() => {
                    updateLocation(city);
                    setIsLocationModalOpen(false);
                  }}
                  className={`w-full py-4 px-5 rounded-2xl text-[14px] font-bold text-left transition-all flex justify-between items-center ${
                    (user?.location || "Jakarta") === city 
                      ? "bg-accent text-white shadow-lg shadow-accent/20" 
                      : "bg-bg border border-border/30 text-text-3 hover:border-accent/40"
                  }`}
                >
                  {city}
                  {(user?.location || "Jakarta") === city && <span className="text-base">✓</span>}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Search */}
      <Link href="/search" className="px-6">
        <div className="flex items-center bg-surface-2/50 border border-border/40 rounded-2xl px-4 py-3 gap-3 group transition-colors cursor-pointer active:bg-surface-3">
          <span className="text-lg opacity-40">🔍</span>
          <p className="text-[13px] text-text-3 font-medium">Cari teman menemanimu...</p>
        </div>
      </Link>

      {/* Banner */}
      <Link href="/search" className="px-6">
        <div className="rounded-[24px] p-5 bg-gradient-to-br from-accent to-[#C44820] relative overflow-hidden group cursor-pointer shadow-xl shadow-accent/15">
          <div className="relative z-10 max-w-[65%]">
            <h2 className="font-lora text-lg font-bold text-white mb-1 leading-tight">Pulang Malam Aman</h2>
            <p className="text-[11px] text-white/80 mb-4 leading-relaxed font-medium">Teman terverifikasi siap menemanimu 24/7</p>
            <span className="inline-block bg-white text-accent text-[10px] font-black px-4 py-1.5 rounded-full tracking-wider transition-all group-hover:scale-105">
              CARI TEMAN →
            </span>
          </div>
          <span className="absolute -right-3 top-1/2 -translate-y-1/2 text-6xl opacity-10 group-hover:scale-110 transition-transform duration-500 select-none">🌙</span>
        </div>
      </Link>

      {/* Categories */}
      <section className="px-6">
        <div className="flex justify-between items-center mb-3 px-1">
          <h3 className="text-[11px] font-black tracking-[1.5px] uppercase text-text-3 opacity-60">Kegiatan</h3>
          <Link href="/search?focus=categories" className="text-[11px] text-accent font-bold cursor-pointer hover:underline">Lihat semua</Link>
        </div>
        <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none -mx-6 px-6 snap-x snap-mandatory">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.label}
              href={`/search?category=${encodeURIComponent(cat.label)}`}
              className={`flex-none flex flex-col items-center gap-1.5 px-4 py-3.5 rounded-[20px] border transition-all cursor-pointer min-w-[72px] text-center active:scale-95 snap-start bg-surface-2 border-border/30 text-text-2 hover:border-accent/40`}
            >
              <span className="text-sm">{cat.icon}</span>
              <span className="text-[10px] font-bold tracking-tight">{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Teman */}
      <section className="px-6">
        <div className="flex justify-between items-center mb-3 px-1">
          <h3 className="text-[11px] font-black tracking-[1.5px] uppercase text-text-3 opacity-60">Terpopuler</h3>
          <Link href="/search" className="text-[11px] text-accent font-bold cursor-pointer hover:underline">Lihat semua</Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-none -mx-6 px-6 snap-x snap-mandatory">
          {popularFriends.map((teman) => (
            <Link
              key={teman.id}
              href={`/friends/${teman.id}`}
              className={`flex-none w-[140px] bg-surface-2/40 border border-border/30 rounded-[22px] p-3 relative overflow-hidden cursor-pointer group active:scale-95 transition-all snap-start`}
            >
              <div className="w-12 h-12 rounded-[18px] bg-surface-3 mb-2 flex items-center justify-center text-3xl relative shadow-inner">
                {teman.avatar}
                <div className={`absolute -bottom-0.5 -right-0.5 w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] border-2 border-surface-2 text-white shadow-sm ${teman.verified ? 'bg-sage' : 'bg-gold'}`}>
                  {teman.verified ? '✓' : '★'}
                </div>
              </div>
              <h4 className="text-[13px] font-bold truncate mb-0.5">{teman.name}</h4>
              <p className="text-[10px] text-text-3 truncate mb-2 font-medium">{teman.tag}</p>
              <div className="flex justify-between items-center pt-1.5 border-t border-border/20">
                <span className="text-[11px] font-black text-gold">★ {teman.rating}</span>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
                  <span className="text-[8px] font-black text-sage uppercase tracking-widest">Ready</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
