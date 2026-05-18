import { createFileRoute, useNavigate, Navigate } from "@tanstack/react-router";
import { useState } from "react";
import { FormShell, SubmitButton } from "./cadastro.cliente";
import { authStore, useAuth } from "../lib/auth-store";

export const Route = createFileRoute("/verificacao")({
  component: Verificacao,
});

const FAKE_CODE = "123456";

function Verificacao() {
  const { pendingSignup } = useAuth();
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (!pendingSignup) return <Navigate to="/" />;

  const isValid = /^\d{6}$/.test(code);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code !== FAKE_CODE) {
      setError("Código incorreto. Use 123456 para testes.");
      return;
    }
    if (pendingSignup.role === "cliente") {
      authStore.loginAsClient();
      navigate({ to: "/home-cliente" });
    } else {
      navigate({ to: "/upload-documentos" });
    }
  };

  return (
    <FormShell
      title="Verificação de Telefone"
      subtitle={`Enviamos um código SMS para ${pendingSignup.telefone}. Use 123456 para simular.`}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">Código de 6 dígitos</label>
          <input
            inputMode="numeric"
            maxLength={6}
            value={code}
            onChange={(e) => { setCode(e.target.value.replace(/\D/g, "").slice(0, 6)); setError(null); }}
            placeholder="000000"
            className={`w-full rounded-xl border px-4 py-3 text-center text-2xl tracking-[0.5em] outline-none transition focus:ring-2 focus:ring-[#1E3A8A]/30 ${
              error ? "border-red-500" : "border-slate-200 focus:border-[#1E3A8A]"
            }`}
          />
          {error && <span className="text-xs text-red-600">{error}</span>}
        </div>
        <SubmitButton disabled={!isValid}>Validar e continuar</SubmitButton>
      </form>
    </FormShell>
  );
}