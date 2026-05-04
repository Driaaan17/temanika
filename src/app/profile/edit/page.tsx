"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";

export default function EditProfilePage() {
  const router = useRouter();
  const { user, updateUser } = useAppContext();
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    await updateUser({ name, email });
    setIsSaving(false);
    router.back();
  };

  return (
    <div className="flex flex-col h-full bg-bg p-6">
      <header className="mb-8">
        <button onClick={() => router.back()} className="text-[11px] font-black uppercase tracking-widest text-text-3 mb-3 opacity-60">
          ← Kembali
        </button>
        <h1 className="font-lora text-2xl font-bold tracking-tight">Edit Profil</h1>
      </header>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label className="text-[11px] font-black text-text-3 uppercase tracking-widest px-1">Nama Lengkap</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-surface-2 border border-border/40 rounded-2xl py-4 px-5 text-[14px] outline-none focus:border-accent/40 transition-all"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[11px] font-black text-text-3 uppercase tracking-widest px-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-surface-2 border border-border/40 rounded-2xl py-4 px-5 text-[14px] outline-none focus:border-accent/40 transition-all"
          />
        </div>

        <button
          onClick={handleSave}
          disabled={isSaving}
          className="w-full bg-accent text-white font-black py-4.5 rounded-[22px] text-[14px] shadow-xl shadow-accent/20 mt-4 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          {isSaving ? "Menyimpan..." : "Simpan Perubahan"}
        </button>
      </div>
    </div>
  );
}
