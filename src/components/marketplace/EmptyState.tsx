import { Link } from "@tanstack/react-router";
import { SearchX } from "lucide-react";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <div className="rounded-full bg-slate-100 p-4">
        <SearchX className="h-8 w-8 text-slate-500" />
      </div>
      <p className="mt-4 max-w-xs text-sm font-medium text-slate-700">
        Nenhum profissional disponível nesta região no momento
      </p>
      <Link
        to="/home-cliente"
        className="mt-6 rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E3A8A]"
      >
        Voltar para o Início
      </Link>
    </div>
  );
}