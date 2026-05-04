"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { FRIENDS, Friend } from "@/data/friends";

interface Message {
  id: number;
  text: string;
  sender: "me" | "them";
  time: string;
}

export default function ChatDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const friendIdStr = params.id as string;
  const friend: Friend | null = useMemo(() => {
    return friendIdStr ? FRIENDS.find(f => f.id === parseInt(friendIdStr)) || null : null;
  }, [friendIdStr]);

  const [isPaid, setIsPaid] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (friend) {
      if (friend.id === 1 || searchParams.get("paid") === "true") {
        setIsPaid(true);
        setMessages([
          { id: 1, text: "Halo! Saya sudah melakukan pembayaran.", sender: "me", time: "19:01" },
          { id: 2, text: "Halo kak! Terima kasih ya. Saya sedang bersiap-siap.", sender: "them", time: "19:02" },
          { id: 3, text: "Oke, saya tunggu di lokasi ya.", sender: "me", time: "19:03" },
        ]);
      }
    }
  }, [friend, searchParams]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const openWhatsApp = () => {
    if (!friend) return;
    const text = encodeURIComponent(`Halo ${friend.name}, saya dari aplikasi Temanika. Saya sudah melakukan pembayaran untuk sesi kita.`);
    window.open(`https://wa.me/${friend.phone}?text=${text}`, '_blank');
  };

  if (!friend) return <div className="p-8 text-center font-bold">Chat tidak ditemukan</div>;

  return (
    <div className="flex flex-col h-full bg-bg overflow-hidden">
      {/* Header */}
      <header className="flex items-center gap-3 px-4 py-2.5 border-b border-border/40 bg-surface-2/30 backdrop-blur-md flex-none z-10">
        <button onClick={() => router.back()} className="text-[10px] font-black uppercase tracking-widest text-text-3 opacity-60 active:scale-90 transition-transform px-1">
          ← Back
        </button>
        <div className="relative flex-none">
          <div className={`w-8.5 h-8.5 rounded-xl bg-surface-3 flex items-center justify-center text-xl border border-border/30 ${friend.color}`}>
            {friend.avatar}
          </div>
          {friend.isOnline && (
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-sage border-2 border-bg shadow-sm" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-[12px] font-black truncate tracking-tight">{friend.name}</h2>
          <div className="flex items-center gap-1">
            <div className="w-1 h-1 rounded-full bg-sage animate-pulse" />
            <span className="text-[8px] text-sage font-black uppercase tracking-widest">Active</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={openWhatsApp} className="w-7.5 h-7.5 rounded-lg bg-surface-3 flex items-center justify-center text-xs active:scale-90 transition-transform">📞</button>
          <button className="px-2 py-1.5 rounded-lg bg-accent/10 text-accent text-[8px] font-black uppercase tracking-wider border border-accent/20 active:scale-95 transition-all">SOS</button>
        </div>
      </header>

      {/* Messages */}
      <div 
        ref={scrollRef} 
        className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 scrollbar-none relative"
      >
        {!isPaid && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-bg/60 backdrop-blur-[2px] z-20">
            <div className="w-16 h-16 bg-surface-3 rounded-2xl flex items-center justify-center text-3xl mb-4 border border-border/30">🔒</div>
            <h3 className="font-lora text-lg font-bold mb-2">Sesi Belum Aktif</h3>
            <p className="text-[11px] text-text-3 font-medium max-w-[200px] leading-relaxed">
              Kamu perlu melakukan pembayaran terlebih dahulu untuk mulai mengobrol dengan <b>{friend.name}</b>.
            </p>
          </div>
        )}

        <div className="text-center my-2">
          <span className="bg-surface-3/30 text-[8px] text-text-3 px-2 py-0.5 rounded-full uppercase tracking-[1.5px] font-black opacity-40">Today</span>
        </div>
        
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col max-w-[85%] ${
              msg.sender === "me" ? "self-end items-end" : "self-start items-start"
            }`}
          >
            <div
              className={`px-3 py-2 rounded-2xl text-[11px] leading-relaxed shadow-sm font-medium ${
                msg.sender === "me"
                  ? "bg-accent text-white rounded-tr-none shadow-accent/10"
                  : "bg-surface-3/50 text-text rounded-tl-none border border-border/30"
              }`}
            >
              {msg.text}
            </div>
            <span className="text-[7px] text-text-3 mt-0.5 px-1 font-black uppercase tracking-tighter opacity-40">{msg.time}</span>
          </div>
        ))}
      </div>

      {/* Input Area or Booking CTA */}
      <div className="p-2.5 bg-surface-2/50 backdrop-blur-md border-t border-border/30 flex flex-col gap-2 flex-none pb-safe">
        {isPaid ? (
          <button
            onClick={openWhatsApp}
            className="w-full bg-[#25D366] text-white font-black py-3.5 rounded-2xl text-[12px] shadow-xl shadow-[#25D366]/20 active:scale-95 transition-all uppercase tracking-widest flex items-center justify-center gap-2"
          >
            <span className="text-lg">💬</span> Chat di WhatsApp
          </button>
        ) : (
          <button
            onClick={() => router.push(`/booking?id=${friend.id}`)}
            className="w-full bg-accent text-white font-black py-3.5 rounded-2xl text-[12px] shadow-xl shadow-accent/20 active:scale-95 transition-all uppercase tracking-widest"
          >
            Pesan Sekarang & Chat
          </button>
        )}
      </div>
    </div>
  );
}
