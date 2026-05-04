"use client";

import React from "react";
import { useRouter } from "next/navigation";

export default function TermsPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col h-full bg-bg p-6 pb-12 overflow-y-auto">
      <header className="mb-8">
        <button onClick={() => router.back()} className="text-[11px] font-black uppercase tracking-widest text-text-3 mb-3 opacity-60">
          ← Kembali
        </button>
        <h1 className="font-lora text-2xl font-bold tracking-tight">Ketentuan Layanan</h1>
        <p className="text-[10px] text-text-3 mt-1 opacity-60 italic">Terakhir diperbarui: 4 Mei 2026</p>
      </header>

      <div className="flex flex-col gap-6 text-[13px] text-text-2 leading-relaxed font-medium">
        <section>
          <h2 className="text-accent font-black uppercase text-[11px] tracking-widest mb-2">1. Pendahuluan</h2>
          <p>Selamat datang di Temanika. Dengan menggunakan aplikasi kami, Anda menyetujui untuk terikat oleh Ketentuan Layanan ini. Temanika adalah platform mockup yang menghubungkan individu untuk jasa teman pendamping.</p>
        </section>

        <section>
          <h2 className="text-accent font-black uppercase text-[11px] tracking-widest mb-2">2. Batasan Layanan</h2>
          <p>Layanan Temanika hanya sebatas pendampingan sosial. Segala bentuk aktivitas ilegal, asusila, atau yang melanggar hukum Negara Republik Indonesia sangat dilarang keras dan akan dilaporkan ke pihak berwajib.</p>
        </section>

        <section>
          <h2 className="text-accent font-black uppercase text-[11px] tracking-widest mb-2">3. Keamanan Pengguna</h2>
          <p>Kami sangat menyarankan agar setiap pertemuan dilakukan di tempat umum. Temanika tidak bertanggung jawab atas kerugian materiil maupun non-materiil yang terjadi di luar sistem aplikasi kami.</p>
        </section>

        <section>
          <h2 className="text-accent font-black uppercase text-[11px] tracking-widest mb-2">4. Pembayaran</h2>
          <p>Semua transaksi harus dilakukan melalui sistem pembayaran resmi di aplikasi (Midtrans). Pembayaran di luar aplikasi bukan merupakan tanggung jawab Temanika.</p>
        </section>

        <section>
          <h2 className="text-accent font-black uppercase text-[11px] tracking-widest mb-2">5. Pembatalan</h2>
          <p>Pembatalan yang dilakukan kurang dari 1 jam sebelum sesi dimulai dapat dikenakan biaya penalti sebesar 50% dari total transaksi.</p>
        </section>

        <div className="mt-8 p-6 bg-surface-2/40 border border-border/30 rounded-[28px] text-center">
          <p className="text-[11px] text-text-3 opacity-60">
            © 2026 Temanika Indonesia. Seluruh hak cipta dilindungi undang-undang.
          </p>
        </div>
      </div>
    </div>
  );
}
