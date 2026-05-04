"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useAppContext } from "@/context/AppContext";

export default function ChatListPage() {
  const { orders } = useAppContext();

  const chats = useMemo(() => {
    // Unique friends from orders
    const uniqueFriendsMap = new Map();
    
    orders.forEach(order => {
      if (!uniqueFriendsMap.has(order.friendId)) {
        uniqueFriendsMap.set(order.friendId, {
          id: order.friendId,
          name: order.friendName,
          avatar: order.friendAvatar,
          lastMsg: "Klik untuk mulai mengobrol...",
          time: order.time,
          online: Math.random() > 0.5,
          unread: 0
        });
      }
    });

    return Array.from(uniqueFriendsMap.values());
  }, [orders]);

  return (
    <div className="flex flex-col h-full bg-bg">
      <header className="px-5 py-4 border-b border-border/40 bg-surface-2/30 backdrop-blur-md sticky top-0 z-10">
        <h1 className="font-lora text-xl font-bold tracking-tight">Pesan</h1>
      </header>

      <div className="flex-1 overflow-y-auto scrollbar-none">
        {chats.length === 0 ? (
          <div className="p-10 text-center flex flex-col items-center gap-4">
            <span className="text-4xl opacity-20">💬</span>
            <p className="text-[12px] text-text-3 font-medium">Belum ada percakapan. Mulailah mencari teman untuk menemanimu!</p>
            <Link href="/search" className="text-[11px] font-black text-accent uppercase tracking-widest">Cari Teman →</Link>
          </div>
        ) : (
          chats.map((chat) => (
            <Link
              key={chat.id}
              href={`/chat/${chat.id}`}
              className="flex items-center gap-3.5 px-5 py-3.5 border-b border-border/30 active:bg-surface-2 transition-colors"
            >
              <div className="relative flex-none">
                <div className="w-12 h-12 rounded-[18px] bg-surface-3 flex items-center justify-center text-2xl border border-border/40">
                  {chat.avatar}
                </div>
                {chat.online && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-sage border-2 border-bg shadow-sm" />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <h3 className="text-[13px] font-bold truncate text-text">{chat.name}</h3>
                  <span className="text-[9px] text-text-3 font-bold uppercase tracking-tighter opacity-60">{chat.time}</span>
                </div>
                <p className={`text-[11px] truncate font-medium text-text-3`}>
                  {chat.lastMsg}
                </p>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
