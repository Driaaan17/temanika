"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function PaymentMethodsPage() {
  const router = useRouter();

  const SAVED_METHODS = [
    { id: 1, type: "GoPay", detail: "0812 **** 5678", icon: "💚" },
    { id: 2, type: "Visa", detail: "Ends in 4242", icon: "💳" },
  ];

  return (
    <div className="flex flex-col h-full bg-bg p-6">
      <header className="mb-8">
        <button onClick={() => router.back()} className="text-[11px] font-black uppercase tracking-widest text-text-3 mb-3 opacity-60">
          ← Kembali
        </button>
        <h1 className="font-lora text-2xl font-bold tracking-tight">Metode Pembayaran</h1>
      </header>

      <div className="flex flex-col gap-4">
        <h2 className="text-[10px] font-black text-text-3 uppercase tracking-widest opacity-60 px-1">Tersimpan</h2>
        {SAVED_METHODS.map((m) => (
          <div key={m.id} className="flex items-center gap-4 p-4 bg-surface-2/40 border border-border/30 rounded-2xl">
            <div className="text-2xl">{m.icon}</div>
            <div className="flex-1">
              <h3 className="text-[13px] font-bold">{m.type}</h3>
              <p className="text-[10px] text-text-3 font-medium opacity-60">{m.detail}</p>
            </div>
            <button className="text-[10px] font-black text-accent uppercase tracking-widest">Edit</button>
          </div>
        ))}

        <button 
          onClick={() => alert("Fitur tambah metode baru akan segera hadir!")}
          className="w-full mt-4 border border-dashed border-border/60 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest text-text-3 hover:bg-surface-2/30 transition-colors"
        >
          + Tambah Metode Baru
        </button>
      </div>
    </div>
  );
}
