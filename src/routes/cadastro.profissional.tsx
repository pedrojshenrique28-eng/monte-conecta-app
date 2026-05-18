import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { FormField } from "../components/forms/FormField";
import {
  FormShell,
  LgpdCheckbox,
  SubmitButton,
} from "./cadastro.cliente";
import {
  isAdult,
  isValidCpfOrCnpj,
  isValidEmail,
  isStrongEnough,
  maskCpfCnpj,
  maskDate,
  maskPhone,
  onlyDigits,
} from "../lib/validators";
import { authStore } from "../lib/auth-store";

export const Route = createFileRoute("/cadastro/profissional")({
  component: CadastroProfissional,
});

const CATEGORIAS = [
  "Reformas e Construção",
  "Beleza e Estética",
  "Aulas Particulares",
  "Saúde e Bem-estar",
  "Eventos",
  "Tecnologia",
  "Transporte e Mudanças",
  "Serviços Domésticos",
  "Automotivo",
  "Outros",
];

function CadastroProfissional() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [dataNasc, setDataNasc] = useState("");
  const [doc, setDoc] = useState("");
  const [telefone, setTelefone] = useState("");
  const [categoria, setCategoria] = useState("");
  const [password, setPassword] = useState("");
  const [aceiteLgpd, setAceiteLgpd] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const errors = useMemo(() => ({
    nome: nome.trim().length < 3 ? "Informe o nome completo ou razão social." : null,
    email: !isValidEmail(email) ? "E-mail inválido." : null,
    dataNasc: !isAdult(dataNasc) ? "Você deve ter no mínimo 18 anos." : null,
    doc: !isValidCpfOrCnpj(doc) ? "CPF ou CNPJ inválido." : null,
    telefone: onlyDigits(telefone).length < 10 ? "Telefone inválido." : null,
    categoria: !categoria ? "Selecione uma categoria de atuação." : null,
    password: !isStrongEnough(password) ? "Senha mínima de 8 caracteres." : null,
  }), [nome, email, dataNasc, doc, telefone, categoria, password]);

  const isValid = Object.values(errors).every((e) => e === null) && aceiteLgpd;
  const show = (k: keyof typeof errors) => (touched[k] ? errors[k] : null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      nome: true, email: true, dataNasc: true, doc: true,
      telefone: true, categoria: true, password: true,
    });
    if (!isValid) return;
    authStore.setPendingSignup({
      role: "profissional",
      nome, email, dataNascimento: dataNasc, documento: doc,
      telefone, categoria, password,
    });
    navigate({ to: "/verificacao" });
  };

  return (
    <FormShell title="Cadastro de Profissional" subtitle="Comece a oferecer seus serviços com credibilidade.">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <FormField label="Nome Completo / Razão Social" value={nome}
          onChange={(e) => setNome(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, nome: true }))}
          error={show("nome")} />
        <FormField label="E-mail" type="email" inputMode="email" value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          error={show("email")} />
        <FormField label="Data de Nascimento" inputMode="numeric" placeholder="00/00/0000"
          value={dataNasc}
          onChange={(e) => setDataNasc(maskDate(e.target.value))}
          onBlur={() => setTouched((t) => ({ ...t, dataNasc: true }))}
          error={show("dataNasc")} />
        <FormField label="CPF ou CNPJ" inputMode="numeric"
          placeholder="CPF ou CNPJ" value={doc}
          onChange={(e) => setDoc(maskCpfCnpj(e.target.value))}
          onBlur={() => setTouched((t) => ({ ...t, doc: true }))}
          error={show("doc")} />
        <FormField label="Telefone Comercial" inputMode="tel" placeholder="(00) 00000-0000"
          value={telefone}
          onChange={(e) => setTelefone(maskPhone(e.target.value))}
          onBlur={() => setTouched((t) => ({ ...t, telefone: true }))}
          error={show("telefone")} />

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">Categoria de Atuação</label>
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, categoria: true }))}
            className={`w-full rounded-xl border bg-white px-4 py-3 text-slate-900 outline-none transition focus:ring-2 focus:ring-[#1E3A8A]/30 ${
              show("categoria")
                ? "border-red-500"
                : "border-slate-200 focus:border-[#1E3A8A]"
            }`}
          >
            <option value="">Selecione...</option>
            {CATEGORIAS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {show("categoria") && <span className="text-xs text-red-600">{show("categoria")}</span>}
        </div>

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