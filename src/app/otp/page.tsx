"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";

function OTPContent() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(59);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAppContext();

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (value: string, index: number) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerify = () => {
    if (otp.every(digit => digit !== "")) {
      login({
        name: searchParams.get('name') || 'Pengguna',
        email: searchParams.get('email') || '',
        role: (searchParams.get('role') as any) || 'user',
        verificationStatus: 'unverified',
      });
      router.push("/");
    }
  };

  return (
    <div className="flex flex-col h-full bg-bg p-8">
      <header className="mt-8 mb-12">
        <h1 className="font-lora text-4xl font-bold mb-2">Verifikasi</h1>
        <p className="text-[14px] text-text-3 font-medium">
          Kami telah mengirimkan kode OTP ke email Anda.
        </p>
      </header>

      <div className="flex flex-col gap-8">
        <div className="flex justify-between gap-3">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              className="w-16 h-20 bg-surface-2 border border-border/40 rounded-[24px] text-center text-3xl font-bold focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all"
            />
          ))}
        </div>

        <div className="text-center">
          <p className="text-[13px] text-text-3 mb-1">Tidak menerima kode?</p>
          {timer > 0 ? (
            <p className="text-[13px] text-accent font-bold">Kirim ulang dalam {timer}s</p>
          ) : (
            <button className="text-[13px] text-accent font-bold hover:underline">
              Kirim Ulang Sekarang
            </button>
          )}
        </div>

        <button
          onClick={handleVerify}
          disabled={!otp.every(digit => digit !== "")}
          className={`w-full py-4.5 rounded-2xl text-[15px] font-bold transition-all shadow-xl ${
            otp.every(digit => digit !== "")
              ? "bg-accent text-white shadow-accent/20 active:scale-95"
              : "bg-surface-3 text-text-3 cursor-not-allowed opacity-50"
          }`}
        >
          Verifikasi & Masuk
        </button>
      </div>

      <footer className="mt-auto pb-8 text-center">
        <Link href="/login" className="text-[13px] text-text-3 hover:text-accent font-medium">
          Kembali ke halaman Masuk
        </Link>
      </footer>
    </div>
  );
}

export default function OTPPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Memuat...</div>}>
      <OTPContent />
    </Suspense>
  );
}
