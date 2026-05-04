"use client";

import React, { useState, Suspense, useMemo, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { FRIENDS, Friend } from "@/data/friends";
import { useAppContext } from "@/context/AppContext";

declare global {
  interface Window {
    snap: any;
  }
}

const METHODS = [
  { id: "qris", name: "QRIS", icon: "⬛", detail: "Scan QR code" },
];

function PaymentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const friendId = searchParams.get("id");
  const friend: Friend | null = useMemo(() => {
    return friendId ? FRIENDS.find(f => f.id === parseInt(friendId)) || null : null;
  }, [friendId]);

  const total = searchParams.get("total") || "0";
  const activity = searchParams.get("activity") || "Sesi";
  const duration = searchParams.get("duration") || "1";
  
  const [selected, setSelected] = useState("qris");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { addOrder } = useAppContext();

  useEffect(() => {
    const snapScript = "https://app.sandbox.midtrans.com/snap/snap.js";
    const clientKey = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || "";
    
    const script = document.createElement("script");
    script.src = snapScript;
    script.setAttribute("data-client-key", clientKey);
    script.async = true;
    
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handlePay = async () => {
    setIsProcessing(true);
    
    try {
      const response = await fetch("/api/payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId: `ORD-${Date.now()}`,
          grossAmount: parseInt(total),
          friendName: friend?.name || "Partner",
        }),
      });
      
      const data = await response.json();
      
      if (data.token) {
        const orderId = data.orderId || `ORD-${Date.now()}`;
        window.snap.pay(data.token, {
          onSuccess: function (result: any) {
            setIsProcessing(false);
            setIsSuccess(true);
            if (friend) {
              addOrder({
                id: orderId,
                friendId: friend.id,
                friendName: friend.name,
                friendAvatar: friend.avatar,
                friendColor: friend.color,
                activity: activity,
                duration: duration,
                total: parseInt(total),
                status: "Aktif",
                date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
                time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
              });
            }
          },
          onPending: function (result: any) {
            setIsProcessing(false);
            alert("Menunggu pembayaran...");
          },
          onError: function (result: any) {
            setIsProcessing(false);
            alert("Pembayaran gagal!");
          },
          onClose: function () {
            setIsProcessing(false);
          }
        });
      } else {
        setIsProcessing(false);
        alert("Gagal memuat pembayaran.");
      }
    } catch (error) {
      console.error(error);
      setIsProcessing(false);
      alert("Terjadi kesalahan.");
    }
  };

  const openWhatsApp = () => {
    if (!friend) return;
    const text = encodeURIComponent(`Halo ${friend.name}, saya dari aplikasi Temanika. Saya sudah melakukan pembayaran untuk sesi kita.`);
    window.open(`https://wa.me/${friend.phone}?text=${text}`, '_blank');
    router.push(`/chat/${friend.id}?paid=true`);
  };

  if (!friend) return <div className="p-8 text-center font-bold">Data tidak valid</div>;

  return (
    <div className="p-4 flex flex-col gap-5 relative min-h-screen pb-10">
      <header>
        <button onClick={() => router.back()} className="text-[11px] font-black uppercase tracking-widest text-text-3 mb-3 flex items-center gap-1.5 opacity-60">
          ← Kembali
        </button>
        <h1 className="font-lora text-xl font-bold tracking-tight">Pembayaran</h1>
        <p className="text-[11px] text-text-3 font-medium">Pilih metode pembayaran favoritmu</p>
      </header>

      {/* Summary Card */}
      <div className="bg-gradient-to-br from-surface-3/50 to-surface-2 border border-border/30 rounded-[28px] p-5 text-center shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-16 h-16 bg-accent/10 blur-2xl rounded-full -mr-8 -mt-8" />
        <p className="text-[9px] text-text-3 font-black uppercase tracking-[2px] mb-1.5 opacity-60">Total Bayar</p>
        <div className="text-3xl font-black text-accent mb-2.5 font-lora tracking-tighter">
          Rp {parseInt(total).toLocaleString('id-ID')}
        </div>
        <div className="flex items-center justify-center gap-1.5 text-[10px] text-text-3 font-bold bg-bg/40 py-1.5 px-3 rounded-full w-fit mx-auto border border-border/20">
          <span>{friend.avatar}</span>
          <span>{friend.name}</span>
          <span className="opacity-30">•</span>
          <span>{duration}j {activity.split(' ').slice(1).join(' ')}</span>
        </div>
      </div>

      {/* Methods List */}
      <div className="flex flex-col gap-2.5">
        <h2 className="text-[10px] font-black text-text-3 uppercase tracking-[1.5px] px-1 opacity-60">Metode Tersedia</h2>
        {METHODS.map((m) => (
          <div
            key={m.id}
            onClick={() => setSelected(m.id)}
            className={`flex items-center gap-3.5 p-3 rounded-2xl border transition-all active:scale-[0.98] ${
              selected === m.id 
                ? "bg-accent/5 border-accent/40 shadow-md shadow-accent/5" 
                : "bg-surface-2/50 border-border/30"
            }`}
          >
            <div className={`text-xl w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
              selected === m.id ? "bg-accent/20" : "bg-bg"
            }`}>{m.icon}</div>
            <div className="flex-1">
              <h3 className="text-[12px] font-bold text-text">{m.name}</h3>
              <p className="text-[9px] text-text-3 font-bold opacity-60">{m.detail}</p>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
              selected === m.id ? "border-accent scale-110" : "border-border/50"
            }`}>
              {selected === m.id && <div className="w-2.5 h-2.5 rounded-full bg-accent animate-in zoom-in duration-300" />}
            </div>
          </div>
        ))}
      </div>

      {/* Security Note */}
      <div className="flex gap-2.5 p-3.5 bg-sage/5 border border-sage/20 rounded-2xl">
        <span className="text-lg">🛡️</span>
        <p className="text-[9px] text-sage font-bold leading-relaxed opacity-80 uppercase tracking-tight">
          Pembayaran diamankan SSL. Dana ditahan escrow hingga sesi selesai & dikonfirmasi.
        </p>
      </div>

      {/* CTA */}
      <div className="mt-1 mb-8">
        <button
          onClick={handlePay}
          disabled={isProcessing || isSuccess}
          className={`w-full text-white font-black py-4 rounded-[22px] text-[14px] shadow-xl transition-all flex items-center justify-center gap-2.5 ${
            isProcessing || isSuccess 
              ? "bg-surface-3 cursor-not-allowed" 
              : "bg-accent shadow-accent/20 active:scale-95"
          }`}
        >
          {isProcessing ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Memproses...
            </>
          ) : (
            <>🔒 Bayar Rp {parseInt(total).toLocaleString('id-ID')}</>
          )}
        </button>
      </div>

      {/* Success Overlay */}
      {isSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-bg/90 backdrop-blur-md animate-in fade-in duration-500">
          <div className="bg-surface border border-border/50 rounded-[44px] p-8 flex flex-col items-center text-center shadow-2xl animate-in zoom-in slide-in-from-bottom-8 duration-700 max-w-[320px]">
            <div className="w-20 h-20 bg-sage rounded-full flex items-center justify-center text-4xl text-white mb-6 shadow-xl shadow-sage/20 animate-bounce">
              ✓
            </div>
            <h2 className="font-lora text-2xl font-black mb-2 tracking-tight">Berhasil!</h2>
            <p className="text-[12px] text-text-3 font-medium leading-relaxed mb-6">
              Pesananmu telah dikonfirmasi. Silakan mulai mengobrol dengan <b>{friend.name}</b>.
            </p>
            <button
              onClick={openWhatsApp}
              className="w-full bg-[#25D366] text-white font-black py-3.5 rounded-2xl text-[12px] shadow-xl shadow-[#25D366]/20 active:scale-95 transition-all uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <span className="text-lg">💬</span> Buka WhatsApp
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center font-bold">Memuat...</div>}>
      <PaymentContent />
    </Suspense>
  );
}
