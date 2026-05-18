import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { FormField } from "../components/forms/FormField";
import {
  isAdult,
  isValidCPF,
  isValidEmail,
  isStrongEnough,
  maskCPF,
  maskDate,
  maskPhone,
  onlyDigits,
} from "../lib/validators";
import { authStore } from "../lib/auth-store";

export const Route = createFileRoute("/cadastro/cliente")({
  component: CadastroCliente,
});

function CadastroCliente() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [dataNasc, setDataNasc] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [password, setPassword] = useState("");
  const [aceiteLgpd, setAceiteLgpd] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const errors = useMemo(() => {
    return {
      nome: nome.trim().length < 3 ? "Informe seu nome completo." : null,
      email: !isValidEmail(email) ? "E-mail inválido." : null,
      dataNasc: !isAdult(dataNasc) ? "Você deve ter no mínimo 18 anos." : null,
      cpf: !isValidCPF(cpf) ? "CPF inválido." : null,
      telefone: onlyDigits(telefone).length < 10 ? "Telefone inválido." : null,
      password: !isStrongEnough(password) ? "Senha mínima de 8 caracteres." : null,
    };
  }, [nome, email, dataNasc, cpf, telefone, password]);

  const isValid = Object.values(errors).every((e) => e === null) && aceiteLgpd;

  const show = (k: keyof typeof errors) => (touched[k] ? errors[k] : null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      nome: true, email: true, dataNasc: true, cpf: true, telefone: true, password: true,
    });
    if (!isValid) return;
    authStore.setPendingSignup({
      role: "cliente",
      nome, email, dataNascimento: dataNasc, documento: cpf, telefone, password,
    });
    navigate({ to: "/verificacao" });
  };

  return (
    <FormShell title="Cadastro de Cliente" subtitle="Para começar a contratar serviços em Montes Claros.">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormField label="Nome Completo" value={nome}
          onChange={(e) => setNome(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, nome: true }))}
          error={show("nome")} autoComplete="name" />
        <FormField label="E-mail" type="email" inputMode="email" value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          error={show("email")} autoComplete="email" />
        <FormField label="Data de Nascimento" inputMode="numeric" placeholder="00/00/0000"
          value={dataNasc}
          onChange={(e) => setDataNasc(maskDate(e.target.value))}
          onBlur={() => setTouched((t) => ({ ...t, dataNasc: true }))}
          error={show("dataNasc")} />
        <FormField label="CPF" inputMode="numeric" placeholder="000.000.000-00" value={cpf}
          onChange={(e) => setCpf(maskCPF(e.target.value))}
          onBlur={() => setTouched((t) => ({ ...t, cpf: true }))}
          error={show("cpf")} />
        <FormField label="Telefone Celular" inputMode="tel" placeholder="(00) 00000-0000"
          value={telefone}
          onChange={(e) => setTelefone(maskPhone(e.target.value))}
          onBlur={() => setTouched((t) => ({ ...t, telefone: true }))}
          error={show("telefone")} />
        <FormField label="Senha" type="password" value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
          error={show("password")} autoComplete="new-password" />

        <LgpdCheckbox checked={aceiteLgpd} onChange={setAceiteLgpd} />

        <SubmitButton disabled={!isValid}>Avançar</SubmitButton>
      </form>
    </FormShell>
  );
}

// Shared local components for both forms
export function FormShell({
  title, subtitle, children,
}: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 animate-in fade-in duration-300">
      <div className="mx-auto max-w-md">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-[#0F172A]">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          {children}
        </div>
      </div>
    </div>
  );
}

export function LgpdCheckbox({
  checked, onChange,
}: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-start gap-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 rounded border-slate-300 text-[#1E3A8A] focus:ring-[#1E3A8A]"
      />
      <span>
        Li e aceito os <strong>Termos de Uso</strong> e as{" "}
        <strong>Políticas de Privacidade de Dados</strong> (Conformidade LGPD).
      </span>
    </label>
  );
}

export function SubmitButton({
  disabled, children,
}: { disabled: boolean; children: React.ReactNode }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="mt-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-base font-medium text-white transition hover:bg-[#1E3A8A] disabled:cursor-not-allowed disabled:bg-slate-300"
    >
      {children}
    </button>
  );
}