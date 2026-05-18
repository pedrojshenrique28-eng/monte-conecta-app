import { createFileRoute, Navigate, Link } from "@tanstack/react-router";
import { authStore, useAuth } from "../lib/auth-store";

export const Route = createFileRoute("/home-cliente")({
  component: HomeCliente,
});

function HomeCliente() {
  const { user } = useAuth();
  if (!user || user.role !== "cliente") return <Navigate to="/" />;

  return (
    <div className="min-h-screen bg-slate-50 animate-in fade-in duration-300">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">Cliente</p>
            <h1 className="text-lg font-semibold text-[#0F172A]">Olá, {user.nome.split(" ")[0]}</h1>
          </div>
          <Link
            to="/"
            onClick={() => authStore.logout()}
            className="text-sm font-medium text-slate-500 hover:text-[#1E3A8A]"
          >
            Sair
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <h2 className="text-xl font-semibold text-[#0F172A]">Home do Cliente</h2>
          <p className="mt-2 text-sm text-slate-500">
            Tela provisória. Os módulos de Busca e Monetização serão adicionados nas próximas etapas.
          </p>
        </div>
      </main>
    </div>
  );
}