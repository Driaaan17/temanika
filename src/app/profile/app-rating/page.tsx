"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function AppRatingPage() {
  const router = useRouter();
  const [rating, setRating] = useState(0);

  return (
    <div className="flex flex-col h-full bg-bg p-6 text-center">
      <header className="mb-10 text-left">
        <button onClick={() => router.back()} className="text-[11px] font-black uppercase tracking-widest text-text-3 mb-3 opacity-60">
          ← Kembali
        </button>
        <h1 className="font-lora text-2xl font-bold tracking-tight">Rating Aplikasi</h1>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center gap-8">
        <div className="text-6xl mb-2">✨</div>
        <div>
          <h2 className="text-xl font-black mb-2">Suka Temanika?</h2>
          <p className="text-[12px] text-text-3 font-medium px-8 leading-relaxed">Ratingmu sangat membantu kami berkembang menjadi lebih baik.</p>
        </div>

        <div className="flex gap-3 text-4xl">
          {[1, 2, 3, 4, 5].map((s) => (
            <button 
              key={s} 
              onClick={() => setRating(s)}
              className={`transition-all active:scale-75 ${s <= rating ? "text-gold drop-shadow-lg" : "text-text-3 opacity-20"}`}
            >
              ★
            </button>
          ))}
        </div>

        <textarea 
          placeholder="Ada masukan untuk kami?"
          className="w-full bg-surface-2/40 border border-border/30 rounded-2xl p-4 text-[12px] outline-none h-32 focus:border-accent/40 transition-all resize-none"
        />

        <button 
          onClick={() => {
            alert("Terima kasih atas ratingnya!");
            router.back();
          }}
          className="w-full bg-accent text-white font-black py-4.5 rounded-[22px] text-[14px] shadow-xl shadow-accent/20 active:scale-95 transition-all"
        >
          Kirim Penilaian
        </button>
      </div>
    </div>
  );
}
