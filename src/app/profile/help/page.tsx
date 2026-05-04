"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function HelpPage() {
  const router = useRouter();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const FAQS = [
    { q: "Bagaimana cara melakukan refund?", a: "Refund dapat diajukan jika sesi dibatalkan oleh partner atau terjadi kendala teknis." },
    { q: "Cara menjadi partner Temanika?", a: "Anda bisa mendaftar melalui menu 'Penyedia Jasa' di halaman awal aplikasi." },
    { q: "Apakah data saya aman?", a: "Sangat aman. Kami menggunakan enkripsi standar industri untuk melindungi seluruh datamu." },
  ];

  return (
    <div className="flex flex-col h-full bg-bg p-6">
      <header className="mb-8">
        <button onClick={() => router.back()} className="text-[11px] font-black uppercase tracking-widest text-text-3 mb-3 opacity-60">
          ← Kembali
        </button>
        <h1 className="font-lora text-2xl font-bold tracking-tight">Pusat Bantuan</h1>
      </header>

      <div className="flex flex-col gap-4">
        <h2 className="text-[10px] font-black text-text-3 uppercase tracking-widest opacity-60 px-1">Pertanyaan Populer</h2>
        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => (
            <div key={i} className="bg-surface-2/40 border border-border/30 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full p-4 flex justify-between items-center text-left"
              >
                <span className="text-[13px] font-bold">{faq.q}</span>
                <span className={`text-accent transition-transform ${openFaq === i ? "rotate-90" : ""}`}>›</span>
              </button>
              {openFaq === i && (
                <div className="px-4 pb-4 text-[11px] text-text-3 font-medium leading-relaxed border-t border-border/20 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 bg-accent/5 border border-accent/20 rounded-[28px] text-center">
          <p className="text-[12px] font-bold mb-4">Masih butuh bantuan?</p>
          <button
            onClick={() => window.open("https://wa.me/6282293388266", "_blank")}
            className="w-full bg-accent text-white font-black py-3.5 rounded-2xl text-[12px] uppercase tracking-widest shadow-lg shadow-accent/20 active:scale-95 transition-all"
          >
            Chat Customer Service
          </button>
        </div>
      </div>
    </div>
  );
}
