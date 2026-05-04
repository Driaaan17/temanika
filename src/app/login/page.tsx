"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"user" | "provider">("user");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="flex flex-col h-full bg-bg p-8">
      <header className="mt-8 mb-12">
        <h1 className="font-lora text-4xl font-bold mb-2">Masuk</h1>
        <p className="text-[14px] text-text-3 font-medium">Selamat datang kembali di Temanika</p>
      </header>

      {/* Role Toggle */}
      <div className="flex bg-surface-2 p-1 rounded-2xl mb-8 border border-border/50">
        <button
          onClick={() => setRole("user")}
          className={`flex-1 py-3 text-[13px] font-bold rounded-xl transition-all ${
            role === "user" ? "bg-accent text-white shadow-lg" : "text-text-3"
          }`}
        >
          Konsumen
        </button>
        <button
          onClick={() => setRole("provider")}
          className={`flex-1 py-3 text-[13px] font-bold rounded-xl transition-all ${
            role === "provider" ? "bg-accent text-white shadow-lg" : "text-text-3"
          }`}
        >
          Penyedia Jasa
        </button>
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <label className="text-[12px] font-bold text-text-3 uppercase tracking-widest px-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@email.com"
            className="w-full bg-surface-2 border border-border/40 rounded-2xl py-4 px-5 text-[14px] outline-none focus:border-accent/40 transition-all"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[12px] font-bold text-text-3 uppercase tracking-widest px-1">Kata Sandi</label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full bg-surface-2 border border-border/40 rounded-2xl py-4 px-5 text-[14px] outline-none focus:border-accent/40 transition-all"
          />
        </div>

        <div className="text-right">
          <button className="text-[12px] text-accent font-bold hover:underline">Lupa Kata Sandi?</button>
        </div>

        <button
          onClick={() => {
            if (!email) return alert("Email harus diisi");
            setIsLoading(true);
            setTimeout(() => {
              // Get name from email before @
              const name = email.split('@')[0];
              router.push(`/otp?email=${encodeURIComponent(email)}&role=${role}&name=${encodeURIComponent(name)}`);
            }, 1500);
          }}
          disabled={isLoading}
          className={`w-full bg-accent text-white font-bold py-4.5 rounded-2xl text-[15px] text-center shadow-xl shadow-accent/20 mt-4 active:scale-95 transition-transform flex items-center justify-center gap-2 ${
            isLoading ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Memproses...
            </>
          ) : (
            `Masuk sebagai ${role === "user" ? "Konsumen" : "Penyedia"}`
          )}
        </button>

        <div className="flex items-center gap-4 my-4">
          <div className="flex-1 h-[1px] bg-border/40" />
          <span className="text-[11px] text-text-3 font-bold uppercase tracking-widest">Atau</span>
          <div className="flex-1 h-[1px] bg-border/40" />
        </div>

        <button className="w-full bg-white text-black font-bold py-4 rounded-2xl text-[14px] flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-transform">
          <span>G</span> Lanjutkan dengan Google
        </button>
      </div>

      <footer className="mt-auto pb-8 text-center">
        <p className="text-[13px] text-text-3">
          Belum punya akun?{" "}
          <Link href="/register" className="text-accent font-bold hover:underline">
            Daftar Sekarang
          </Link>
        </p>
      </footer>
    </div>
  );
}
