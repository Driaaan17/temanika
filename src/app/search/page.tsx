"use client";

import React, { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Friend } from "@/data/friends";

const CATEGORIES = [
  { label: "Temani Nyore", icon: "🌅" },
  { label: "Bersihkan", icon: "🧹" },
  { label: "Antar Pulang", icon: "🚶" },
  { label: "Ngobrol", icon: "☕" },
  { label: "Jaga Kucing", icon: "🐱" },
];

function SearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("category");
  const initialFocus = searchParams.get("focus") === "categories";

  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(initialCat);
  const [isCategoryFocus, setIsCategoryFocus] = useState(initialFocus);
  const [friends, setFriends] = useState<Friend[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    const fetchFriends = async () => {
      try {
        const response = await fetch("/api/friends");
        const data = await response.json();
        setFriends(data);
      } catch (err) {
        console.error("Failed to fetch friends:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFriends();
  }, []);

  const filteredFriends = useMemo(() => {
    return friends.filter(f => {
      const matchesQuery = f.name.toLowerCase().includes(query.toLowerCase()) || 
                           f.tag.toLowerCase().includes(query.toLowerCase());
      
      const matchesCategory = !activeCategory || f.activities.some((act: string) => act.toLowerCase().includes(activeCategory.toLowerCase()));
      const isReady = f.isOnline;

      return matchesQuery && matchesCategory && isReady;
    });
  }, [query, activeCategory, friends]);

  return (
    <div className="flex flex-col h-full bg-bg">
      {/* Sticky Header */}
      <header className="px-5 py-4 bg-surface-2/30 backdrop-blur-md sticky top-0 z-20 flex flex-col gap-3 border-b border-border/40">
        <button onClick={() => router.back()} className="text-[10px] font-black uppercase tracking-widest text-text-3 opacity-60 active:scale-90 transition-transform w-fit">
          ← Kembali
        </button>
        <div className="relative group">
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama atau kegiatan..."
            autoFocus
            className="w-full bg-bg border border-border/40 rounded-xl py-2.5 pl-10 pr-4 text-[12px] font-medium outline-none focus:border-accent/40 transition-all shadow-sm"
          />
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base opacity-40 group-focus-within:opacity-100 transition-opacity">🔍</span>
          {query && (
            <button 
              onClick={() => setQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] bg-surface-3 w-5 h-5 rounded-full flex items-center justify-center text-text-3 opacity-60"
            >
              ✕
            </button>
          )}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto scrollbar-none p-5 flex flex-col gap-6">
        {/* Categories Pills / Grid */}
        <section>
          <div className="flex justify-between items-center mb-3 px-1">
            <h3 className="text-[10px] font-black tracking-[1.5px] uppercase text-text-3 opacity-60">
              {isCategoryFocus ? "Semua Kategori" : "Kategori"}
            </h3>
            {isCategoryFocus && (
              <button onClick={() => setIsCategoryFocus(false)} className="text-[10px] text-accent font-bold">Tutup</button>
            )}
          </div>
          
          <div className={`${isCategoryFocus ? "grid grid-cols-3 gap-2.5" : "flex gap-2 overflow-x-auto pb-1 scrollbar-none"}`}>
            {(isCategoryFocus ? [...CATEGORIES, { label: "Makan", icon: "🍜" }, { label: "Event", icon: "🎉" }, { label: "Lainnya", icon: "✨" }] : CATEGORIES).map((cat) => (
              <button
                key={cat.label}
                onClick={() => {
                  setActiveCategory(activeCategory === cat.label ? null : cat.label);
                  if (isCategoryFocus) setIsCategoryFocus(false);
                }}
                className={`flex-none rounded-2xl border text-[9px] font-black uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-1.5 ${
                  isCategoryFocus ? "flex-col p-4 aspect-[4/5]" : "px-3.5 py-1.5"
                } ${
                  activeCategory === cat.label
                    ? "bg-accent border-accent text-white shadow-lg shadow-accent/20"
                    : "bg-surface-2/50 border-border/30 text-text-3"
                }`}
              >
                <span className={isCategoryFocus ? "text-xl" : "text-sm"}>{cat.icon}</span>
                <span className="truncate w-full">{cat.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Results */}
        <section>
          <div className="flex justify-between items-center mb-4 px-1">
            <h3 className="text-[10px] font-black tracking-[1.5px] uppercase text-text-3 opacity-60">
              {query || activeCategory ? `Hasil Pencarian (${filteredFriends.length})` : "Rekomendasi Teman"}
            </h3>
          </div>

          <div className="flex flex-col gap-3">
            {filteredFriends.length > 0 ? (
              filteredFriends.map((f) => (
                <Link
                  key={f.id}
                  href={`/friends/${f.id}`}
                  className="flex items-center gap-3.5 p-3 bg-surface-2/30 border border-border/30 rounded-2xl active:bg-surface-2 transition-colors group"
                >
                  <div className={`w-12 h-12 rounded-xl bg-surface-3 flex items-center justify-center text-2xl border border-border/30 relative ${f.color}`}>
                    {f.avatar}
                    <div className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[8px] border-2 border-bg text-white shadow-sm ${f.verified ? 'bg-sage' : 'bg-gold'}`}>
                      {f.verified ? '✓' : '★'}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[13px] font-bold truncate group-hover:text-accent transition-colors">{f.name}</h4>
                    <p className="text-[10px] text-text-3 font-medium truncate opacity-80">{f.tag}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[9px] font-black text-gold">★ {f.rating}</span>
                      <span className="text-text-3 opacity-20 text-[8px]">•</span>
                      <div className="flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
                        <span className="text-[8px] font-black text-sage uppercase tracking-widest">Ready</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-text-3 opacity-40 group-hover:translate-x-0.5 transition-transform">›</span>
                </Link>
              ))
            ) : query === "" && !activeCategory ? (
              <>
                {/* Recent Searches Simulation */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {["Sari Dewi", "Bimo Aji", "Antar Pulang", "Ngobrol"].map((tag) => (
                    <button 
                      key={tag}
                      onClick={() => setQuery(tag)}
                      className="px-3 py-1.5 bg-surface-3/50 border border-border/20 rounded-lg text-[10px] font-bold text-text-3"
                    >
                      🕒 {tag}
                    </button>
                  ))}
                </div>
                
                {/* Recommendations */}
                <div className="flex flex-col gap-3">
                  <h4 className="text-[9px] font-black uppercase tracking-widest text-text-3 opacity-40 mb-1">Rekomendasi Teratas</h4>
                  {friends.slice(0, 3).map((f) => (
                    <Link
                      key={f.id}
                      href={`/friends/${f.id}`}
                      className="flex items-center gap-3 p-2.5 bg-surface-2/20 border border-border/20 rounded-xl active:bg-surface-2 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-surface-3 flex items-center justify-center text-xl border border-border/20">{f.avatar}</div>
                      <div className="flex-1">
                        <h5 className="text-[12px] font-bold">{f.name}</h5>
                        <p className="text-[9px] text-text-3">{f.tag}</p>
                      </div>
                      <span className="text-[10px] font-black text-accent">{f.price}</span>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <div className="py-12 text-center flex flex-col items-center gap-3">
                <span className="text-4xl grayscale opacity-30">🔍</span>
                <p className="text-[12px] text-text-3 font-medium">Tidak menemukan teman yang cocok...</p>
                <button 
                  onClick={() => { setQuery(""); setActiveCategory(null); }}
                  className="text-[10px] font-black text-accent uppercase tracking-widest border-b border-accent/30 pb-0.5 mt-2"
                >
                  Reset Pencarian
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center font-bold">Memuat Pencarian...</div>}>
      <SearchContent />
    </Suspense>
  );
}
