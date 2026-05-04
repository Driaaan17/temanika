"use client";

import React, { useState, useEffect, Suspense, useMemo } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Friend } from "@/data/friends";

function BookingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const friendId = searchParams.get("id");
  const [friend, setFriend] = useState<Friend | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (friendId) {
      fetch(`/api/friends?id=${friendId}`)
        .then(res => res.json())
        .then(data => {
          if (!data.error) setFriend(data);
        })
        .finally(() => setIsLoading(false));
    }
  }, [friendId]);

  const [selectedActivity, setSelectedActivity] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [duration, setDuration] = useState(1);

  useEffect(() => {
    if (friend && !selectedActivity) {
      setSelectedActivity(friend.activities[0]);
      setSelectedTime(friend.availability[0]);
    }
  }, [friend, selectedActivity]);

  if (isLoading) return <div className="p-8 text-center font-bold">Memuat data pemesanan...</div>;
  if (!friend) return <div className="p-8 text-center">Teman tidak ditemukan</div>;

  const basePrice = parseInt(friend.price.replace('k/jam', '000'));
  const subtotal = basePrice * duration;
  const platformFee = 5000;
  const discount = 7000;
  const total = subtotal + platformFee - discount;

  return (
    <div className="p-4 flex flex-col gap-5 pb-10">
      {/* Header */}
      <header>
        <button onClick={() => router.back()} className="text-[11px] font-black uppercase tracking-widest text-text-3 mb-3 flex items-center gap-1.5 opacity-60">
          ← Kembali
        </button>
        <h1 className="font-lora text-xl font-bold tracking-tight">Buat Pesanan</h1>
        <p className="text-[11px] text-text-3 font-medium">Lengkapi detail sesi yang diinginkan</p>
      </header>

      {/* Mini Profile */}
      <div className="flex items-center gap-3 bg-surface-2/40 border border-border/30 rounded-2xl p-3">
        <div className={`w-9 h-9 rounded-xl bg-surface-3 flex items-center justify-center text-xl border ${friend.color}`}>
          {friend.avatar}
        </div>
        <div className="flex-1">
          <h3 className="text-[12px] font-bold">{friend.name}</h3>
          <p className="text-[10px] text-text-3 font-bold opacity-60 uppercase tracking-tighter">★ {friend.rating} · {friend.price}</p>
        </div>
        <button className="w-8 h-8 bg-surface-3 rounded-lg flex items-center justify-center text-sm active:scale-90 transition-transform">
          💬
        </button>
      </div>

      {/* Form Groups */}
      <div className="flex flex-col gap-5">
        <section>
          <label className="block text-[10px] font-black mb-2.5 uppercase tracking-[1.5px] text-text-3 opacity-60">Kegiatan</label>
          <div className="grid grid-cols-2 gap-2">
            {friend.activities.map((act) => (
              <button
                key={act}
                onClick={() => setSelectedActivity(act)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border transition-all active:scale-95 ${
                  selectedActivity === act
                    ? "bg-accent/10 border-accent/40 text-accent shadow-sm"
                    : "bg-surface-2/50 border-border/30 text-text-2"
                }`}
              >
                <span className="text-lg">{act.split(' ')[0]}</span>
                <span className="text-[10px] font-bold tracking-tight">{act.split(' ').slice(1).join(' ')}</span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <label className="block text-[10px] font-black mb-2.5 uppercase tracking-[1.5px] text-text-3 opacity-60">Pilih Jadwal</label>
          <div className="flex flex-wrap gap-2">
            {friend.availability.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`px-4 py-2.5 rounded-xl border text-[11px] font-bold transition-all active:scale-95 ${
                  selectedTime === time
                    ? "bg-accent/10 border-accent/40 text-accent shadow-sm"
                    : "bg-surface-2/50 border-border/30 text-text-3"
                }`}
              >
                {time}
              </button>
            ))}
          </div>
          <p className="mt-2 text-[9px] text-text-3 italic font-medium opacity-60">* Jadwal menyesuaikan zona waktu provider ({friend.location})</p>
        </section>

        <section>
          <label className="block text-[10px] font-black mb-2.5 uppercase tracking-[1.5px] text-text-3 opacity-60">Durasi Sesi</label>
          <div className="grid grid-cols-4 gap-1.5">
            {[1, 2, 3, 4].map((hr) => (
              <button
                key={hr}
                onClick={() => setDuration(hr)}
                className={`py-2 rounded-xl border text-[10px] font-bold transition-all active:scale-95 ${
                  duration === hr
                    ? "bg-accent/10 border-accent/40 text-accent"
                    : "bg-surface-2/50 border-border/30 text-text-2"
                }`}
              >
                {hr} Jam
              </button>
            ))}
          </div>
        </section>

        <section>
          <label className="block text-[10px] font-black mb-2.5 uppercase tracking-[1.5px] text-text-3 opacity-60">Lokasi Pertemuan</label>
          <div className="bg-surface-2/40 border border-border/30 rounded-2xl p-3 flex items-center gap-3 cursor-pointer group active:bg-surface-3 transition-colors">
            <span className="text-lg group-hover:scale-110 transition-transform">📍</span>
            <div className="flex-1">
              <div className="text-[11px] font-bold text-text">Tentukan Lokasi</div>
              <div className="text-[9px] text-text-3 font-medium truncate max-w-[200px]">Jl. Kemang Raya No. 12...</div>
            </div>
            <span className="text-text-3 text-xs">›</span>
          </div>
        </section>

        <section className="bg-surface-2/30 border border-border/30 rounded-[24px] p-4 mt-1 shadow-sm">
          <div className="flex justify-between text-[11px] text-text-3 font-medium mb-1.5">
            <span>Tarif ({duration} jam)</span>
            <span>Rp {subtotal.toLocaleString('id-ID')}</span>
          </div>
          <div className="flex justify-between text-[11px] text-text-3 font-medium mb-1.5">
            <span>Platform Fee</span>
            <span>Rp {platformFee.toLocaleString('id-ID')}</span>
          </div>
          <div className="flex justify-between text-[10px] text-sage mb-2.5 font-black uppercase tracking-wider">
            <span>Voucher TEMAN10</span>
            <span>- Rp {discount.toLocaleString('id-ID')}</span>
          </div>
          <div className="pt-2.5 border-t border-border/20 flex justify-between items-center">
            <span className="text-[12px] font-black text-text-3 uppercase tracking-wider">Total</span>
            <span className="text-[18px] font-black text-accent tracking-tighter">Rp {total.toLocaleString('id-ID')}</span>
          </div>
        </section>
      </div>

      {/* CTA */}
      <div className="mt-2 mb-6">
        <Link 
          href={`/payment?id=${friend.id}&total=${total}&activity=${selectedActivity}&duration=${duration}`} 
          className="block w-full bg-accent text-white font-black py-4 rounded-[22px] text-center text-[14px] shadow-xl shadow-accent/20 active:scale-95 transition-all"
        >
          Konfirmasi Pesanan →
        </Link>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Memuat...</div>}>
      <BookingContent />
    </Suspense>
  );
}

