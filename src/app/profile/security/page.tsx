"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function SecurityPage() {
  const router = useRouter();
  const [settings, setSettings] = useState({
    fa: true,
    notif: false,
    visibility: true,
  });

  const toggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex flex-col h-full bg-bg p-6">
      <header className="mb-8">
        <button onClick={() => router.back()} className="text-[11px] font-black uppercase tracking-widest text-text-3 mb-3 opacity-60">
          ← Kembali
        </button>
        <h1 className="font-lora text-2xl font-bold tracking-tight">Keamanan</h1>
      </header>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 bg-surface-2/40 border border-border/30 rounded-[28px] p-6">
          {[
            { id: "fa", label: "Autentikasi 2 Faktor", desc: "Amankan akun dengan kode SMS/Email" },
            { id: "notif", label: "Notifikasi Login", desc: "Beritahu saya jika ada login baru" },
            { id: "visibility", label: "Profil Publik", desc: "Izinkan orang lain menemukan profil saya" },
          ].map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-[13px] font-bold">{item.label}</h3>
                <p className="text-[10px] text-text-3 font-medium opacity-60 leading-tight">{item.desc}</p>
              </div>
              <button 
                onClick={() => toggle(item.id as any)}
                className={`w-12 h-6 rounded-full transition-all relative ${settings[item.id as keyof typeof settings] ? "bg-accent" : "bg-surface-3"}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings[item.id as keyof typeof settings] ? "left-7" : "left-1"}`} />
              </button>
            </div>
          ))}
        </div>

        <button className="w-full bg-surface-3 border border-border/40 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest active:scale-95 transition-all">
          Ubah Kata Sandi
        </button>
      </div>
    </div>
  );
}
