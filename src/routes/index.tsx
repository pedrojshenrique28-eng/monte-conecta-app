import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Splash,
});

function Splash() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-slate-50 to-white px-6 animate-in fade-in duration-500">
      <div className="w-full max-w-md text-center">
        <div className="mb-10">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0F172A] text-2xl font-bold text-white">
            MC
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#0F172A]">
            Serviços Montes Claros
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Conectando profissionais e clientes da nossa cidade com segurança e elegância.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            to="/cadastro/cliente"
            className="rounded-xl bg-[#0F172A] px-6 py-4 text-base font-medium text-white shadow-sm transition hover:bg-[#1E3A8A]"
          >
            Quero Contratar Serviços
          </Link>
          <Link
            to="/cadastro/profissional"
            className="rounded-xl border border-[#0F172A] bg-white px-6 py-4 text-base font-medium text-[#0F172A] transition hover:bg-slate-50"
          >
            Quero Oferecer Serviços
          </Link>
        </div>

        <p className="mt-10 text-xs text-slate-400">
          Montes Claros · MG
        </p>
      </div>
    </div>
  );
}
