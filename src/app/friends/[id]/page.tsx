"use client";

import React from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { Friend } from "@/data/friends";

const REVIEWS = [
  { id: 1, user: "Andi K.", rating: 5, text: "Sangat ramah dan buat aku nyaman! Pulang dari kerja jadi nggak takut lagi. Recommended banget!" },
  { id: 2, user: "Maya L.", rating: 5, text: "Tepat waktu, asik diajak ngobrol. Pasti bakal pesan lagi 👍" },
];

export default function FriendDetail() {
  const router = useRouter();
  const params = useParams();
  const friendId = params?.id as string;
  const [friend, setFriend] = React.useState<Friend | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    if (friendId) {
      fetch(`/api/friends?id=${friendId}`)
        .then(res => res.json())
        .then(data => {
          if (!data.error) setFriend(data);
        })
        .finally(() => setIsLoading(false));
    }
  }, [friendId]);

  if (isLoading) return <div className="p-8 text-center font-bold">Memuat profil teman...</div>;

  if (!friend) return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center gap-4 bg-bg">
      <div className="text-5xl animate-bounce">🔍</div>
      <h2 className="font-lora text-xl font-bold text-text tracking-tight">Teman tidak ditemukan</h2>
      <p className="text-[12px] text-text-3 font-medium mb-4">Sepertinya halaman yang kamu cari tidak tersedia atau ID salah.</p>
      <button 
        onClick={() => router.push("/")} 
        className="px-8 py-3 bg-accent text-white text-[13px] font-black rounded-2xl shadow-xl shadow-accent/20 active:scale-95 transition-all"
      >
        Kembali ke Beranda
      </button>
    </div>
  );

  return (
    <div className="flex flex-col pb-24">
      {/* Hero */}
      <div className="h-[200px] bg-gradient-to-b from-surface-3/50 to-bg flex flex-col items-center justify-end pb-4 relative">
        <button onClick={() => router.back()} className="absolute top-[20px] left-4 w-8 h-8 bg-black/30 rounded-xl flex items-center justify-center backdrop-blur-md text-white active:scale-90 transition-transform z-10">
          ←
        </button>
        <button className="absolute top-[20px] right-4 w-8 h-8 bg-black/30 rounded-xl flex items-center justify-center backdrop-blur-md text-white active:scale-90 transition-transform z-10">
          🤍
        </button>
        <div className={`w-16 h-16 rounded-2xl bg-surface-3 flex items-center justify-center text-4xl relative mb-2.5 border border-white/10 shadow-2xl ${friend.color}`}>
          {friend.avatar}
          <div className={`absolute -bottom-1 -right-1 w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] border-2 border-bg text-white shadow-lg ${friend.verified ? 'bg-sage' : 'bg-gold'}`}>
            {friend.verified ? '✓' : '★'}
          </div>
        </div>
        <h1 className="font-lora text-lg font-bold tracking-tight">{friend.name}</h1>
        <div className="flex items-center gap-1.5 mt-1">
          <span className="text-[9px] font-black uppercase tracking-widest text-text-3 opacity-60">
            {friend.verified ? 'Verified Partner' : 'Community Member'}
          </span>
          <span className="text-text-3 opacity-30">•</span>
          <span className={`text-[9px] font-black uppercase tracking-widest ${friend.isOnline ? "text-sage" : "text-text-3 opacity-60"}`}>
            {friend.isOnline ? "Online" : "Offline"}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="p-4 flex flex-col gap-6">
        <div className="grid grid-cols-4 gap-0.5 bg-surface-2/50 border border-border/30 rounded-[22px] overflow-hidden">
          {[
            { label: 'Rating', val: `★ ${friend.rating}`, color: 'text-gold' },
            { label: 'Sesi', val: friend.sessions, color: 'text-text' },
            { label: 'Respons', val: friend.responseTime, color: 'text-sage' },
            { label: 'Harga', val: friend.price.split('/')[0], color: 'text-accent' },
          ].map((stat, idx) => (
            <div key={idx} className={`p-3 text-center flex flex-col justify-center ${idx !== 3 ? 'border-r border-border/30' : ''}`}>
              <span className={`block text-[13px] font-black ${stat.color}`}>{stat.val}</span>
              <span className="text-[8px] text-text-3 font-black uppercase tracking-tighter opacity-50">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Bio */}
        <section>
          <h2 className="text-[11px] font-black uppercase tracking-[1.5px] text-text-3 mb-2 opacity-60">Tentang {friend.name.split(' ')[0]}</h2>
          <p className="text-[12px] text-text-2 leading-relaxed font-medium mb-4">
            {friend.bio}
          </p>
          
          <div className="bg-surface-3/30 border border-border/20 rounded-2xl p-4 grid grid-cols-2 gap-y-4 gap-x-2">
            <div>
              <span className="block text-[8px] text-text-3 font-black uppercase tracking-widest opacity-50 mb-1">Umur</span>
              <span className="text-[11px] font-bold text-text">{friend.age} Tahun</span>
            </div>
            <div>
              <span className="block text-[8px] text-text-3 font-black uppercase tracking-widest opacity-50 mb-1">Hobi</span>
              <span className="text-[11px] font-bold text-text truncate block">{friend.hobbies.join(", ")}</span>
            </div>
            <div>
              <span className="block text-[8px] text-text-3 font-black uppercase tracking-widest opacity-50 mb-1">Bahasa</span>
              <span className="text-[11px] font-bold text-text">{friend.languages.join(", ")}</span>
            </div>
            <div>
              <span className="block text-[8px] text-text-3 font-black uppercase tracking-widest opacity-50 mb-1">Makanan Favorit</span>
              <span className="text-[11px] font-bold text-text truncate block">{friend.favoriteFood}</span>
            </div>
          </div>
        </section>

        {/* Activities */}
        <section>
          <h2 className="text-[11px] font-black uppercase tracking-[1.5px] text-text-3 mb-2.5 opacity-60">Kegiatan</h2>
          <div className="flex flex-wrap gap-1.5">
            {friend.activities.map(act => (
              <span key={act} className="px-3 py-1 bg-surface-2 border border-border/40 rounded-xl text-[10px] font-bold text-text-2">
                {act}
              </span>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-[11px] font-black uppercase tracking-[1.5px] text-text-3 opacity-60">Ulasan</h2>
            <span className="text-[10px] text-accent font-bold uppercase tracking-wider">Lihat Semua</span>
          </div>
          <div className="flex flex-col gap-2.5">
            {REVIEWS.map(rev => (
              <div key={rev.id} className="bg-surface-2/30 border border-border/30 rounded-2xl p-3.5">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[12px] font-bold">{rev.user}</span>
                  <div className="flex gap-0.5 text-[8px] text-gold">
                    {"★".repeat(rev.rating)}
                  </div>
                </div>
                <p className="text-[11px] text-text-3 italic leading-relaxed font-medium">&quot;{rev.text}&quot;</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Floating CTA */}
      <div className="fixed bottom-[56px] inset-x-0 p-4 bg-gradient-to-t from-bg via-bg/80 to-transparent z-40">
        <Link 
          href={`/booking?id=${friend.id}`} 
          className="block w-full bg-accent text-white font-black py-4 rounded-[22px] text-center text-[13px] shadow-xl shadow-accent/20 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          📅 Pesan {friend.name.split(' ')[0]} — {friend.price}
        </Link>
      </div>
    </div>
  );
}
