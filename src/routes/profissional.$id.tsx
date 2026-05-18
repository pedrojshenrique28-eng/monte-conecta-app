import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { BadgeCheck, ChevronLeft, MapPin, MessageCircle, Star } from "lucide-react";
import { useAuth } from "../lib/auth-store";
import { findProfissional } from "../lib/catalog";

export const Route = createFileRoute("/profissional/$id")({
  component: ProfissionalPage,
});

function ProfissionalPage() {
  const { id } = Route.useParams();
  const { user } = useAuth();
  if (!user || user.role !== "cliente") return <Navigate to="/" />;
  const p = findProfissional(id);
  if (!p) return <Navigate to="/home-cliente" />;

  const whatsappUrl = `https://wa.me/${p.whatsapp}?text=${encodeURIComponent(
    `Olá ${p.nome}, encontrei seu perfil no aplicativo e gostaria de mais informações.`,
  )}`;

  return (
    <div className="min-h-screen bg-slate-50 animate-in fade-in duration-300">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-6 py-4">
          <Link
            to="/home-cliente"
            className="rounded-full border border-slate-200 p-2 text-slate-600 hover:text-[#1E3A8A]"
            aria-label="Voltar"
          >
            <ChevronLeft className="h-4 w-4" />
          </Link>
          <p className="text-base font-semibold text-[#0F172A]">Perfil do Profissional</p>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-5 px-6 py-6">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_rgb(15,23,42,0.04)]">
          <div className="flex items-start gap-4">
            <img
              src={p.fotoUrl}
              alt={p.nome}
              className="h-20 w-20 rounded-xl bg-slate-100 object-cover"
            />
            <div className="min-w-0 flex-1">
              <h1 className="text-lg font-semibold text-[#0F172A]">{p.nome}</h1>
              <p className="text-sm text-slate-500">{p.categoriaNome}</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-700">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {p.avaliacao.toFixed(1)}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3 w-3" /> Montes Claros, MG
                </span>
                {p.verificado && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    <BadgeCheck className="h-3 w-3" /> Identidade Verificada
                  </span>
                )}
                {p.tier !== "free" && (
                  <span className="rounded-full bg-[#0F172A] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    {p.tier}
                  </span>
                )}
              </div>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-slate-600">{p.bio}</p>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-sm font-semibold text-[#0F172A]">Depoimento</h2>
          <p className="mt-2 text-sm italic text-slate-600">"{p.depoimento}"</p>
        </section>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgb(16,185,129,0.25)] transition-colors hover:bg-emerald-600"
        >
          <MessageCircle className="h-4 w-4" />
          Conversar no WhatsApp
        </a>
      </main>
    </div>
  );
}