"use client";

import React, { useState, Suspense, useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Friend } from "@/data/friends";
import { useAppContext } from "@/context/AppContext";

function RatingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const friendId = searchParams.get("id");
  const orderId = searchParams.get("orderId");
  const { setOrderRating } = useAppContext();
  
  const [friend, setFriend] = useState<Friend | null>(null);
  const [isLoading, setIsLoading] = useState(true);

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

  const [rating, setRating] = useState(5);

  if (isLoading) return <div className="p-8 text-center font-bold">Memuat data ulasan...</div>;
  if (!friend) return <div className="p-8 text-center">Data ulasan tidak valid</div>;

  const handleSubmit = () => {
    if (orderId) {
      setOrderRating(orderId, rating);
      alert("Ulasan terkirim! Terima kasih apresiasinya.");
      router.push("/profile");
    } else {
      router.push("/");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center gap-5 bg-bg relative overflow-hidden">
      {/* Celebration Orbs */}
      <div className="absolute top-[-5%] right-[-5%] w-[250px] h-[250px] rounded-full bg-sage/5 blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[5%] left-[-5%] w-[180px] h-[180px] rounded-full bg-accent/5 blur-[60px] pointer-events-none" />

      <div className="w-16 h-16 bg-sage/15 text-sage rounded-[24px] flex items-center justify-center text-3xl animate-bounce shadow-xl shadow-sage/10 relative z-10">
        ✓
      </div>
      
      <div className="relative z-10">
        <h1 className="font-lora text-2xl font-black mb-1.5 tracking-tight">Sesi Selesai!</h1>
        <p className="text-[11px] text-text-3 font-medium opacity-80 uppercase tracking-widest">Waktunya memberikan apresiasi</p>
      </div>

      <div className="w-full max-w-[300px] bg-surface-2/40 border border-border/30 rounded-[36px] p-6 flex flex-col items-center gap-3 shadow-2xl relative z-10">
        <div className={`w-14 h-14 rounded-2xl bg-surface-3 flex items-center justify-center text-3xl border border-border/30 ${friend.color}`}>
          {friend.avatar}
        </div>
        <div className="mb-1">
          <h3 className="text-[14px] font-black tracking-tight">{friend.name}</h3>
          <p className="text-[9px] text-text-3 font-black uppercase tracking-widest opacity-40">Partner Temanika</p>
        </div>
        
        <div className="flex gap-2 text-2xl my-2">
          {[1, 2, 3, 4, 5].map((s) => (
            <button 
              key={s} 
              onClick={() => setRating(s)}
              className={`transition-all active:scale-75 ${s <= rating ? "text-gold drop-shadow-[0_0_10px_rgba(212,168,67,0.3)] scale-110" : "text-text-3 opacity-20"}`}
            >
              ★
            </button>
          ))}
        </div>

        <textarea 
          placeholder="Berikan ulasan singkatmu..."
          className="w-full bg-bg/40 border border-border/30 rounded-2xl p-4 text-[11px] outline-none h-24 focus:border-accent/40 transition-all resize-none font-medium text-center"
        />
      </div>

      <div className="flex flex-col gap-3 w-full max-w-[300px] mt-4 relative z-10">
        <button 
          onClick={handleSubmit}
          className="w-full bg-accent text-white font-black py-4 rounded-[22px] text-[13px] shadow-xl shadow-accent/20 transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          Kirim Ulasan ★
        </button>
        <Link 
          href="/" 
          className="w-full text-text-3 font-black py-2 rounded-2xl text-[10px] uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity text-center"
        >
          Lewati Sekarang
        </Link>
      </div>
    </div>
  );
}

export default function RatingPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Memuat...</div>}>
      <RatingContent />
    </Suspense>
  );
}
