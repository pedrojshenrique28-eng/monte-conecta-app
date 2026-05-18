import { useEffect, useState } from "react";
import { createFileRoute, Navigate, Link, useNavigate } from "@tanstack/react-router";
import { Bell, MapPin, Search, HeartPulse, Sparkles, Scale, Wrench, GraduationCap } from "lucide-react";
import { authStore, useAuth } from "../lib/auth-store";
import { macroSegmentos, getBlackBanners } from "../lib/catalog";
import { BannerCarousel } from "../components/marketplace/BannerCarousel";

export const Route = createFileRoute("/home-cliente")({
  component: HomeCliente,
});

const iconMap = { HeartPulse, Sparkles, Scale, Wrench, GraduationCap } as const;

function HomeCliente() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  if (!user || user.role !== "cliente") return <Navigate to="/" />;

  const banners = getBlackBanners();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim().length >= 3) {
      navigate({ to: "/buscar", search: { q: query.trim() } });
    }
  }

  function onChange(v: string) {
    setQuery(v);
    if (v.trim().length >= 3) {
      navigate({ to: "/buscar", search: { q: v.trim() } });
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 animate-in fade-in duration-300">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Olá, {user.nome.split(" ")[0]}
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-[#0F172A]">
              <MapPin className="h-3.5 w-3.5 text-[#1E3A8A]" />
              Montes Claros, MG
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="relative rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:text-[#1E3A8A]"
              aria-label="Notificações"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-rose-500" />
            </button>
            <button
              type="button"
              onClick={() => {
                authStore.logout();
                navigate({ to: "/" });
              }}
              className="text-xs font-medium text-slate-500 hover:text-[#1E3A8A]"
            >
              Sair
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-8 px-6 py-6">
        <form onSubmit={onSubmit} className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => onChange(e.target.value)}
            placeholder="De qual serviço você precisa hoje?"
            className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-[#0F172A] placeholder:text-slate-400 shadow-[0_2px_8px_rgb(15,23,42,0.04)] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/10"
          />
        </form>

        <BannerCarousel banners={banners} loading={loading} label="Destaque Premium" />

        <section className="space-y-3">
          <div className="flex items-baseline justify-between">
            <h2 className="text-base font-semibold text-[#0F172A]">Categorias</h2>
            <span className="text-xs text-slate-400">{macroSegmentos.length} áreas</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {macroSegmentos.map((m) => {
              const Icon = iconMap[m.icone as keyof typeof iconMap] ?? Search;
              return (
                <Link
                  key={m.slug}
                  to="/categoria/$slug"
                  params={{ slug: m.slug }}
                  className={`group rounded-xl border border-slate-200 bg-gradient-to-br ${m.cor} p-4 transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgb(15,23,42,0.08)]`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-[#0F172A] shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold leading-snug text-[#0F172A]">{m.nome}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600">{m.descricao}</p>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}