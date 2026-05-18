import { createFileRoute, Navigate, Link } from "@tanstack/react-router";
import { authStore, useAuth } from "../lib/auth-store";

export const Route = createFileRoute("/pendente-analise")({
  component: PendenteAnalise,
});

function PendenteAnalise() {
  const { user } = useAuth();
  if (!user || user.role !== "profissional" || user.status !== "pendente_analise") {
    return <Navigate to="/" />;
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6 animate-in fade-in duration-300">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-2xl">
          ⏳
        </div>
        <h1 className="text-xl font-semibold text-[#0F172A]">Cadastro recebido!</h1>
        <p className="mt-3 text-sm text-slate-600">
          Seu perfil está em análise de segurança. Aguarde a liberação administrativa.
        </p>
        <p className="mt-4 text-xs text-slate-400">
          Status: <span className="font-medium text-amber-600">pendente_analise</span>
        </p>
        <Link
          to="/"
          onClick={() => authStore.logout()}
          className="mt-6 inline-block rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}