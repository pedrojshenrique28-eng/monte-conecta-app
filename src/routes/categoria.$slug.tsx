import { useEffect, useState } from "react";
import { createFileRoute, Link, Navigate, useNavigate } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAuth } from "../lib/auth-store";
import { findMacro, getCategoryBanners } from "../lib/catalog";
import { BannerCarousel } from "../components/marketplace/BannerCarousel";

export const Route = createFileRoute("/categoria/$slug")({
  component: CategoriaPage,
});

function CategoriaPage() {
  const { slug } = Route.useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, [slug]);

  if (!user || user.role !== "cliente") return <Navigate to="/" />;
  const macro = findMacro(slug);
  if (!macro) return <Navigate to="/home-cliente" />;

  const banners = getCategoryBanners(slug);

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
          <div>
            <p className="text-xs uppercase tracking-wider text-slate-400">Categoria</p>
            <h1 className="text-base font-semibold text-[#0F172A]">{macro.nome}</h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-6 px-6 py-6">
        <BannerCarousel banners={banners} loading={loading} label="Em destaque" />

        <section className="space-y-4">
          <h2 className="text-sm font-semibold text-[#0F172A]">Especialidades</h2>
          <div className="space-y-3">
            {macro.especialidades.map((esp) => (
              <div key={esp.slug} className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="text-sm font-semibold text-[#0F172A]">{esp.nome}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {esp.subcategorias.map((sub) => (
                    <button
                      key={sub.slug}
                      onClick={() =>
                        navigate({
                          to: "/buscar",
                          search: { macro: macro.slug, esp: esp.slug, sub: sub.slug },
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#1E3A8A] hover:bg-white"
                    >
                      {sub.nome}
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}