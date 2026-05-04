"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";

export default function VerifyPage() {
  const router = useRouter();
  const { user, updateVerificationStatus } = useAppContext();
  const [image, setImage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    // Auto-open camera on mount
    const timer = setTimeout(() => {
      openCamera();
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const openCamera = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async () => {
    if (!image) return alert("Pilih foto terlebih dahulu");
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          image, 
          email: user?.email || "unknown" 
        }),
      });

      const data = await response.json();

      if (data.success) {
        updateVerificationStatus("pending");
        router.push("/profile");
      } else {
        alert(data.error || "Gagal mengirim verifikasi");
      }
    } catch (error) {
      console.error("Verification error:", error);
      alert("Terjadi kesalahan koneksi");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-bg p-6">
      <header className="mb-8">
        <button onClick={() => router.back()} className="text-[11px] font-black uppercase tracking-widest text-text-3 mb-3 opacity-60">
          ← Kembali
        </button>
        <h1 className="font-lora text-2xl font-bold tracking-tight">Verifikasi Identitas</h1>
      </header>

      <div className="flex flex-col gap-6">
        <div className="bg-accent/5 border border-accent/20 rounded-[28px] p-6 text-center">
          <div className="text-4xl mb-4">🤳</div>
          <h2 className="text-[14px] font-black mb-2">Instruksi Foto</h2>
          <ul className="text-[11px] text-text-3 font-medium text-left space-y-2 list-disc pl-4 opacity-80">
            <li>Pegang KTP di samping wajah Anda.</li>
            <li>Pastikan wajah dan detail KTP terlihat jelas.</li>
            <li>Hindari cahaya yang memantul pada kartu.</li>
          </ul>
        </div>

        <div className="relative group">
          <input
            type="file"
            accept="image/*"
            capture="user"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />
          <div 
            onClick={openCamera}
            className={`w-full aspect-square rounded-[32px] border-2 border-dashed flex flex-col items-center justify-center gap-3 transition-all cursor-pointer ${image ? "border-accent/40 bg-surface-2" : "border-border/60 bg-surface-2/30"}`}
          >
            {image ? (
              <img src={image} alt="KTP Preview" className="w-full h-full object-cover rounded-[30px]" />
            ) : (
              <>
                <div className="text-3xl opacity-40">📷</div>
                <span className="text-[11px] font-black uppercase tracking-widest text-text-3 opacity-60">Buka Kamera / Unggah</span>
              </>
            )}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!image || isSubmitting}
          className={`w-full py-4.5 rounded-[22px] text-[14px] font-black transition-all flex items-center justify-center gap-2 shadow-xl ${
            image && !isSubmitting 
              ? "bg-accent text-white shadow-accent/20 active:scale-95" 
              : "bg-surface-3 text-text-3 cursor-not-allowed opacity-50"
          }`}
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Mengirim...
            </>
          ) : (
            "Kirim untuk Verifikasi"
          )}
        </button>
      </div>
    </div>
  );
}
