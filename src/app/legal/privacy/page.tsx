"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function PrivacyPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col h-full bg-bg p-6 pb-12 overflow-y-auto">
      <header className="mb-8">
        <button onClick={() => router.back()} className="text-[11px] font-black uppercase tracking-widest text-text-3 mb-3 opacity-60">
          ← Kembali
        </button>
        <h1 className="font-lora text-2xl font-bold tracking-tight">Kebijakan Privasi</h1>
        <p className="text-[10px] text-text-3 mt-1 opacity-60 italic">Terakhir diperbarui: 4 Mei 2026</p>
      </header>

      <div className="flex flex-col gap-6 text-[13px] text-text-2 leading-relaxed font-medium">
        <section>
          <h2 className="text-accent font-black uppercase text-[11px] tracking-widest mb-2">1. Data yang Kami Kumpulkan</h2>
          <p>Kami mengumpulkan data pribadi seperti nama, email, nomor telepon, dan foto identitas (untuk proses verifikasi) guna memastikan keamanan ekosistem Temanika.</p>
        </section>

        <section>
          <h2 className="text-accent font-black uppercase text-[11px] tracking-widest mb-2">2. Penggunaan Data</h2>
          <p>Data Anda digunakan semata-mata untuk proses operasional aplikasi, termasuk otentikasi, transaksi pembayaran, dan layanan bantuan pelanggan.</p>
        </section>

        <section>
          <h2 className="text-accent font-black uppercase text-[11px] tracking-widest mb-2">3. Keamanan Data</h2>
          <p>Kami menggunakan standar keamanan enkripsi untuk melindungi data Anda. Data foto KTP yang diunggah akan dihapus dari cache setelah verifikasi selesai dilakukan oleh staff.</p>
        </section>

        <section>
          <h2 className="text-accent font-black uppercase text-[11px] tracking-widest mb-2">4. Pihak Ketiga</h2>
          <p>Kami bekerja sama dengan Midtrans sebagai mitra pembayaran resmi. Informasi pembayaran Anda dikelola secara aman oleh pihak Midtrans sesuai standar industri.</p>
        </section>

        <section>
          <h2 className="text-accent font-black uppercase text-[11px] tracking-widest mb-2">5. Hak Anda</h2>
          <p>Anda berhak untuk meminta penghapusan akun dan data pribadi Anda kapan saja melalui menu pengaturan atau menghubungi pusat bantuan kami.</p>
        </section>

        <div className="mt-8 p-6 bg-surface-2/40 border border-border/30 rounded-[28px] text-center">
          <p className="text-[11px] text-text-3 opacity-60">
            Privasi Anda adalah prioritas kami di Temanika.
          </p>
        </div>
      </div>
    </div>
  );
}
