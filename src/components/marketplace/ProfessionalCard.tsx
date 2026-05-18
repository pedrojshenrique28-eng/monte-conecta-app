import { Link } from "@tanstack/react-router";
import { BadgeCheck, Star } from "lucide-react";
import type { Profissional } from "../../lib/catalog";

export function ProfessionalCard({
  p,
  sponsored = false,
}: {
  p: Profissional;
  sponsored?: boolean;
}) {
  return (
    <Link
      to="/profissional/$id"
      params={{ id: p.id }}
      className="group relative block rounded-xl border border-slate-200 bg-white p-4 shadow-[0_2px_12px_rgb(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgb(15,23,42,0.08)]"
    >
      {sponsored && (
        <span className="absolute right-3 top-3 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-800">
          Patrocinado
        </span>
      )}
      <div className="flex gap-4">
        <img
          src={p.fotoUrl}
          alt={p.nome}
          className="h-16 w-16 shrink-0 rounded-xl bg-slate-100 object-cover"
        />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-semibold text-[#0F172A]">{p.nome}</h3>
          <p className="text-xs text-slate-500">{p.categoriaNome}</p>
          <div className="mt-1 flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-700">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {p.avaliacao.toFixed(1)}
            </span>
            {p.verificado && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                <BadgeCheck className="h-3 w-3" /> Identidade Verificada
              </span>
            )}
          </div>
        </div>
      </div>
      <p className="mt-3 line-clamp-2 text-xs italic text-slate-500">"{p.depoimento}"</p>
    </Link>
  );
}

export function ProfessionalCardSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex gap-4">
        <div className="h-16 w-16 rounded-xl bg-slate-200" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-2/3 rounded bg-slate-200" />
          <div className="h-3 w-1/3 rounded bg-slate-200" />
          <div className="h-3 w-1/2 rounded bg-slate-200" />
        </div>
      </div>
      <div className="mt-3 h-3 w-full rounded bg-slate-200" />
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
    </div>
  );
}