"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppContext } from "@/context/AppContext";
export default function OrdersPage() {
  const router = useRouter();
  const { orders, updateOrderStatus } = useAppContext();

  const activeOrders = orders.filter(o => o.status === "Aktif");
  const pastOrders = orders.filter(o => o.status !== "Aktif");
  const latestActive = activeOrders.length > 0 ? activeOrders[0] : null;

  const handleFinishSession = (id: string, friendId: number) => {
    updateOrderStatus(id, "Selesai");
    router.push(`/rating?id=${friendId}&orderId=${id}`);
  };

  return (
    <div className="flex flex-col h-full bg-bg">
      <header className="px-5 py-4 border-b border-border/40 bg-surface-2/30 backdrop-blur-md sticky top-0 z-10 flex items-center gap-4">
        <button onClick={() => router.back()} className="text-[10px] font-black uppercase tracking-widest text-text-3 opacity-60">
          ← Kembali
        </button>
        <h1 className="font-lora text-xl font-bold tracking-tight">Riwayat Pesanan</h1>
      </header>

      <div className="flex-1 overflow-y-auto scrollbar-none p-4 flex flex-col gap-4 pb-20">
        {/* Active Order Highlight */}
        {latestActive && (
          <section className="bg-accent/5 border border-accent/20 rounded-[28px] p-5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-accent/10 blur-2xl rounded-full -mr-8 -mt-8" />
            <div className="flex justify-between items-start mb-4">
              <span className="px-2.5 py-1 bg-accent text-white text-[8px] font-black uppercase tracking-widest rounded-lg shadow-lg shadow-accent/20">
                Sedang Berjalan
              </span>
              <span className="text-[9px] text-accent font-black uppercase tracking-widest">Sekarang</span>
            </div>
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl bg-surface-3 flex items-center justify-center text-3xl border border-accent/30 shadow-inner ${latestActive.friendColor}`}>
                {latestActive.friendAvatar}
              </div>
              <div className="flex-1">
                <h3 className="text-[14px] font-black tracking-tight text-text">{latestActive.friendName}</h3>
                <p className="text-[10px] text-text-3 font-bold opacity-60 uppercase tracking-tighter">{latestActive.activity} • {latestActive.duration} Jam</p>
              </div>
              <Link href={`/chat/${latestActive.friendId}`} className="bg-accent text-white w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-lg shadow-accent/20 active:scale-90 transition-transform">
                💬
              </Link>
            </div>
            <button
              onClick={() => handleFinishSession(latestActive.id, latestActive.friendId)}
              className="w-full mt-4 bg-sage text-white font-black py-2.5 rounded-xl text-[11px] uppercase tracking-widest shadow-lg shadow-sage/20 active:scale-95 transition-all"
            >
              Selesaikan Sesi & Beri Rating
            </button>
          </section>
        )}

        {/* History List */}
        <div className="mt-4 flex flex-col gap-3">
          <h3 className="text-[10px] font-black tracking-[1.5px] uppercase text-text-3 mb-1 px-1 opacity-60">Pesanan Sebelumnya</h3>
          {pastOrders.length === 0 ? (
            <p className="text-[12px] text-text-3 opacity-60 text-center py-8">Belum ada riwayat pesanan.</p>
          ) : pastOrders.map((order) => (
            <div
              key={order.id}
              className="bg-surface-2/30 border border-border/30 rounded-[22px] p-4 flex flex-col gap-3 group active:bg-surface-2 transition-colors"
            >
              <div className="flex justify-between items-center">
                <span className="text-[9px] text-text-3 font-bold tracking-widest opacity-60 uppercase">{order.id}</span>
                <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${order.status === 'Selesai' ? 'bg-sage/10 text-sage' : 'bg-red-500/10 text-red-500'
                  }`}>
                  {order.status}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl bg-surface-3 flex items-center justify-center text-2xl border ${order.friendColor}`}>
                  {order.friendAvatar}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[13px] font-bold truncate text-text">{order.friendName}</h4>
                  <p className="text-[10px] text-text-3 font-medium truncate opacity-60 uppercase tracking-tighter">
                    {order.activity} • {order.date}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[12px] font-black text-text">Rp {order.total.toLocaleString('id-ID')}</span>
                  <span className="block text-[8px] text-text-3 font-bold uppercase tracking-tighter opacity-40">Selesai {order.time}</span>
                </div>
              </div>

              {order.status === "Selesai" && !order.rating && (
                <Link
                  href={`/rating?id=${order.friendId}&orderId=${order.id}`}
                  className="mt-1 w-full bg-surface-3 border border-border/40 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest text-accent text-center active:scale-95 transition-all"
                >
                  Beri Ulasan ★
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
