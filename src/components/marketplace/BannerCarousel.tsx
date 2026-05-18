import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import type { Profissional } from "../../lib/catalog";

interface Props {
  banners: Profissional[];
  loading?: boolean;
  label?: string;
}

export function BannerCarousel({ banners, loading, label = "Destaques" }: Props) {
  const [idx, setIdx] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (banners.length <= 1) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % banners.length), 5000);
    return () => clearInterval(id);
  }, [banners.length]);

  if (loading) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-200">
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      </div>
    );
  }

  if (banners.length === 0) return null;
  const current = banners[idx];

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{label}</p>
      <button
        type="button"
        onClick={() => navigate({ to: "/profissional/$id", params: { id: current.id } })}
        className="group relative block aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#0F172A] text-left shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-opacity duration-500"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 transition-transform duration-700 group-hover:scale-105"
          style={{
            backgroundImage: `linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)`,
          }}
        />
        <div className="relative flex h-full flex-col justify-between p-6">
          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white/90 backdrop-blur">
            ★ Premium
          </span>
          <div>
            <h3 className="text-2xl font-semibold text-white">{current.nome}</h3>
            <p className="mt-1 text-sm text-white/80">{current.categoriaNome} · Montes Claros, MG</p>
          </div>
        </div>
      </button>
      {banners.length > 1 && (
        <div className="flex justify-center gap-1.5 pt-1">
          {banners.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === idx ? "w-6 bg-[#0F172A]" : "w-1.5 bg-slate-300"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}