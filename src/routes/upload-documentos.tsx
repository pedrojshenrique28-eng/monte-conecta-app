import { createFileRoute, useNavigate, Navigate } from "@tanstack/react-router";
import { useState } from "react";
import { FormShell, SubmitButton } from "./cadastro.cliente";
import { authStore, useAuth } from "../lib/auth-store";

export const Route = createFileRoute("/upload-documentos")({
  component: UploadDocumentos,
});

function UploadDocumentos() {
  const { pendingSignup } = useAuth();
  const navigate = useNavigate();
  const [rg, setRg] = useState(false);
  const [selfie, setSelfie] = useState(false);

  if (!pendingSignup || pendingSignup.role !== "profissional") {
    return <Navigate to="/" />;
  }

  const isValid = rg && selfie;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    authStore.setProfessionalPending();
    navigate({ to: "/pendente-analise" });
  };

  return (
    <FormShell
      title="Documentos de Identidade"
      subtitle="Por segurança, precisamos verificar a sua identidade antes da liberação."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <UploadButton label="Foto do RG ou CNH" done={rg} onClick={() => setRg(true)} />
        <UploadButton label="Foto Selfie com o Documento" done={selfie} onClick={() => setSelfie(true)} />
        <SubmitButton disabled={!isValid}>Concluir envio</SubmitButton>
      </form>
    </FormShell>
  );
}

function UploadButton({ label, done, onClick }: { label: string; done: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center justify-between rounded-xl border px-4 py-4 text-left transition ${
        done
          ? "border-emerald-500 bg-emerald-50 text-emerald-800"
          : "border-slate-200 bg-white text-slate-800 hover:border-[#1E3A8A]"
      }`}
    >
      <span className="font-medium">{label}</span>
      <span className="text-xs uppercase tracking-wide">
        {done ? "Enviado ✓" : "Enviar"}
      </span>
    </button>
  );
}