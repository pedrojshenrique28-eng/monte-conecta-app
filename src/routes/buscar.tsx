import { useEffect, useState } from "react";
import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { useAuth } from "../lib/auth-store";
import { searchProfissionais, interleaveSponsored } from "../lib/catalog";
import {
  ProfessionalCard,
  ProfessionalCardSkeleton,
} from "../components/marketplace/ProfessionalCard";
import { EmptyState } from "../components/marketplace/EmptyState";

interface BuscarSearch {
  q?: string;
  macro?: string;
  esp?: string;
  sub?: string;
}

export const Route = createFileRoute("/buscar")({
  validateSearch: (s: Record<string, unknown>): BuscarSearch => ({
    q: typeof s.q === "string" ? s.q : undefined,
    macro: typeof s.macro === "string" ? s.macro : undefined,
    esp: typeof s.esp === "string" ? s.esp : undefined,
    sub: typeof s.sub === "string" ? s.sub : undefined,
  }),
  component: BuscarPage,
});

function BuscarPage() {
  const { user } = useAuth();
  const search = Route.useSearch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, [search.q, search.macro, search.esp, search.sub]);

  if (!user || user.role !== "cliente") return <Navigate to="/" />;

  const resultados = searchProfissionais({
    query: search.q,
    macroSlug: search.macro,
    especialidadeSlug: search.esp,
    subcategoriaSlug: search.sub,
  });
  const mixed = interleaveSponsored(resultados);

  const title = search.q
    ? `Resultados para "${search.q}"`
    : search.sub || search.macro
      ? "Profissionais"
      : "Buscar";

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
            <p className="text-xs uppercase tracking-wider text-slate-400">Listagem</p>
            <h1 className="text-base font-semibold text-[#0F172A]">{title}</h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-3 px-6 py-6">
        {loading ? (
          <>
            <ProfessionalCardSkeleton />
            <ProfessionalCardSkeleton />
            <ProfessionalCardSkeleton />
          </>
        ) : resultados.length === 0 ? (
          <EmptyState />
        ) : (
          mixed.map((item, i) => (
            <ProfessionalCard
              key={`${item.kind}-${item.data.id}-${i}`}
              p={item.data}
              sponsored={item.kind === "sponsored"}
            />
          ))
        )}
      </main>
    </div>
  );
}