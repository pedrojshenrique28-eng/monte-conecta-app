import { useSyncExternalStore } from "react";

export type UserRole = "cliente" | "profissional";
export type AccountStatus = "ativo" | "pendente_analise";

export interface PendingSignup {
  role: UserRole;
  nome: string;
  email: string;
  dataNascimento: string;
  documento: string; // CPF or CPF/CNPJ
  telefone: string;
  categoria?: string;
  password: string;
}

export interface CurrentUser {
  role: UserRole;
  nome: string;
  email: string;
  status: AccountStatus;
}

interface AuthState {
  pendingSignup: PendingSignup | null;
  user: CurrentUser | null;
}

let state: AuthState = { pendingSignup: null, user: null };
const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) l();
}

export const authStore = {
  getState: () => state,
  subscribe: (cb: () => void) => {
    listeners.add(cb);
    return () => listeners.delete(cb);
  },
  setPendingSignup: (s: PendingSignup | null) => {
    state = { ...state, pendingSignup: s };
    emit();
  },
  loginAsClient: () => {
    const p = state.pendingSignup;
    if (!p) return;
    state = {
      pendingSignup: null,
      user: { role: "cliente", nome: p.nome, email: p.email, status: "ativo" },
    };
    emit();
  },
  setProfessionalPending: () => {
    const p = state.pendingSignup;
    if (!p) return;
    state = {
      pendingSignup: null,
      user: { role: "profissional", nome: p.nome, email: p.email, status: "pendente_analise" },
    };
    emit();
  },
  logout: () => {
    state = { pendingSignup: null, user: null };
    emit();
  },
};

export function useAuth() {
  return useSyncExternalStore(authStore.subscribe, authStore.getState, authStore.getState);
}