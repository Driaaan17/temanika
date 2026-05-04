"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [role, setRole] = useState<"user" | "provider">("user");
  const [isLoading, setIsLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="flex flex-col h-full bg-bg p-8 overflow-y-auto scrollbar-none">
      <header className="mt-4 mb-10">
        <h1 className="font-lora text-4xl font-bold mb-2">Daftar</h1>
        <p className="text-[14px] text-text-3 font-medium">Bergabung dengan komunitas Temanika</p>
      </header>

      {/* Role Selection Card */}
      <div className="flex flex-col gap-4 mb-8">
        <label className="text-[12px] font-bold text-text-3 uppercase tracking-widest px-1">Saya ingin bergabung sebagai</label>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setRole("user")}
            className={`p-4 rounded-2xl border-2 transition-all text-left flex flex-col gap-2 ${
              role === "user" ? "border-accent bg-accent/5" : "border-border/40 bg-surface-2"
            }`}
          >
            <span className="text-2xl">🛍️</span>
            <div>
              <div className="text-[13px] font-bold">Konsumen</div>
              <div className="text-[10px] text-text-3 leading-tight mt-0.5">Cari teman untuk menemanimu</div>
            </div>
          </button>
          <button
            onClick={() => setRole("provider")}
            className={`p-4 rounded-2xl border-2 transition-all text-left flex flex-col gap-2 ${
              role === "provider" ? "border-accent bg-accent/5" : "border-border/40 bg-surface-2"
            }`}
          >
            <span className="text-2xl">🤝</span>
            <div>
              <div className="text-[13px] font-bold">Penyedia</div>
              <div className="text-[10px] text-text-3 leading-tight mt-0.5">Berikan jasa dan dapatkan penghasilan</div>
            </div>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label className="text-[12px] font-bold text-text-3 uppercase tracking-widest px-1">Nama Lengkap</label>
          <input
            type="text"
            placeholder="Masukkan nama sesuai KTP"
            className="w-full bg-surface-2 border border-border/40 rounded-2xl py-4 px-5 text-[14px] outline-none focus:border-accent/40 transition-all"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[12px] font-bold text-text-3 uppercase tracking-widest px-1">Email</label>
          <input
            type="email"
            placeholder="nama@email.com"
            className="w-full bg-surface-2 border border-border/40 rounded-2xl py-4 px-5 text-[14px] outline-none focus:border-accent/40 transition-all"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[12px] font-bold text-text-3 uppercase tracking-widest px-1">Kata Sandi</label>
          <input
            type="password"
            placeholder="Min. 8 karakter"
            className="w-full bg-surface-2 border border-border/40 rounded-2xl py-4 px-5 text-[14px] outline-none focus:border-accent/40 transition-all"
          />
        </div>

        <div className="flex gap-3 px-1 mt-2">
          <input 
            type="checkbox" 
            id="agreement" 
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="w-5 h-5 mt-0.5 rounded-lg border-border/40 accent-accent"
          />
          <label htmlFor="agreement" className="text-[11px] text-text-3 leading-relaxed flex-1">
            Saya menyetujui <Link href="/legal/terms" className="text-accent font-bold">Syarat & Ketentuan</Link> serta <Link href="/legal/privacy" className="text-accent font-bold">Kebijakan Privasi</Link> yang berlaku di Temanika.
          </label>
        </div>

        <button
          onClick={() => {
            if (!agreed) return;
            setIsLoading(true);
            setTimeout(() => {
              window.location.href = "/otp";
            }, 1500);
          }}
          disabled={isLoading || !agreed}
          className={`w-full bg-accent text-white font-bold py-4.5 rounded-2xl text-[15px] text-center shadow-xl shadow-accent/20 mt-2 active:scale-95 transition-transform flex items-center justify-center gap-2 ${
            isLoading || !agreed ? "opacity-40 cursor-not-allowed grayscale" : ""
          }`}
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Memproses...
            </>
          ) : (
            "Daftar Akun"
          )}
        </button>
      </div>

      <footer className="mt-8 pb-8 text-center">
        <p className="text-[13px] text-text-3">
          Sudah punya akun?{" "}
          <Link href="/login" className="text-accent font-bold hover:underline">
            Masuk
          </Link>
        </p>
      </footer>
    </div>
  );
}
