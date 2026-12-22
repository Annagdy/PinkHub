"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

/**
 * Dados públicos da usuária conectada.
 */
export interface UserProfile {
  nickname: string;
  email: string;
}

/**
 * Conta salva no navegador, com o hash da senha e o salt usado.
 */
interface Account extends UserProfile {
  salt: string;
  passwordHash: string;
}

/**
 * Estado e ações disponibilizados por {@link usePinkHub}.
 */
interface PinkHubContextValue {
  ready: boolean;
  savedIds: string[];
  toggleSaveJob: (jobId: string) => boolean;
  isSaved: (jobId: string) => boolean;
  user: UserProfile | null;
  register: (nickname: string, email: string, password: string) => Promise<string | null>;
  login: (email: string, password: string) => Promise<string | null>;
  logout: () => void;
}

const PinkHubContext = createContext<PinkHubContextValue | undefined>(undefined);

// Sem servidor: as contas existem apenas neste navegador.
const ACCOUNTS_KEY = "pinkhub_accounts";
const SESSION_KEY = "pinkhub_session";
const savedKey = (email: string) => `pinkhub_saved_jobs:${email}`;

// Chaves da versão anterior (perfil sem senha)
const OLD_USER_KEY = "pinkhub_user";
const OLD_SAVED_KEY = "pinkhub_saved_jobs";

const STORAGE_ERROR =
  "Não foi possível acessar o armazenamento seguro. Use um navegador atualizado e acesse o site por HTTPS.";

/**
 * Lê e interpreta um valor JSON do `localStorage`.
 *
 * @param key - Chave a ser lida.
 * @param fallback - Valor usado se a chave não existir ou a leitura falhar.
 * @returns O valor salvo ou o `fallback`.
 */
function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Converte bytes em uma string hexadecimal.
 *
 * @param bytes - Bytes a converter.
 * @returns Dois caracteres hexadecimais por byte.
 */
const toHex = (bytes: Uint8Array) =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");

// A senha nunca é salva em texto puro: guardamos só o hash PBKDF2 com salt.
/**
 * Deriva o hash da senha com PBKDF2 (SHA-256, 310.000 iterações).
 *
 * @param password - Senha digitada pela usuária.
 * @param salt - Salt exclusivo da conta.
 * @returns Hash em hexadecimal.
 * @throws Se a Web Crypto API não estiver disponível (ex.: site sem HTTPS).
 */
async function hashPassword(password: string, salt: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(salt), iterations: 310000 },
    key,
    256,
  );
  return toHex(new Uint8Array(bits));
}

/**
 * Fornece a sessão e as vagas salvas para toda a aplicação.
 *
 * As contas existem apenas no navegador atual, pois o site não tem servidor.
 *
 * @param props - Propriedades do componente.
 * @param props.children - Árvore que terá acesso ao contexto.
 * @param props.jobIds - IDs das vagas que existem atualmente.
 * @returns O provider do contexto.
 */
export function PinkHubProvider({
  children,
  jobIds,
}: {
  children: React.ReactNode;
  jobIds: string[];
}) {
  const [ready, setReady] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);

  // Esconde IDs salvos de vagas que não existem mais (sem apagá-los).
  const visibleSavedIds = savedIds.filter((id) => jobIds.includes(id));

  /**
   * Inicia a sessão e carrega as vagas salvas da conta.
   *
   * @param profile - Apelido e e-mail da conta.
   */
  const startSession = ({ nickname, email }: UserProfile) => {
    localStorage.setItem(SESSION_KEY, JSON.stringify(email));
    setUser({ nickname, email });
    setSavedIds(readJson<string[]>(savedKey(email), []));
  };

  useEffect(() => {
    const email = readJson<string | null>(SESSION_KEY, null);
    const account = email
      ? readJson<Record<string, Account>>(ACCOUNTS_KEY, {})[email]
      : undefined;
    if (account) {
      setUser({ nickname: account.nickname, email: account.email });
      setSavedIds(readJson<string[]>(savedKey(account.email), []));
    }
    setReady(true);
  }, []);

  /**
   * Cria uma conta e inicia a sessão.
   *
   * @param nickname - Apelido exibido no perfil.
   * @param rawEmail - E-mail digitado; é salvo sem espaços e em minúsculas.
   * @param password - Senha; apenas o hash é salvo.
   * @returns `null` em caso de sucesso, ou a mensagem de erro.
   */
  const register = async (nickname: string, rawEmail: string, password: string) => {
    const email = rawEmail.trim().toLowerCase();
    try {
      const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
      const passwordHash = await hashPassword(password, salt);
      const accounts = readJson<Record<string, Account>>(ACCOUNTS_KEY, {});
      if (accounts[email]) return "Já existe uma conta com este e-mail.";

      const account = { nickname: nickname.trim(), email, salt, passwordHash };
      localStorage.setItem(
        ACCOUNTS_KEY,
        JSON.stringify({ ...accounts, [email]: account }),
      );

      // Recupera as vagas salvas antes de existir senha, se o e-mail for o mesmo
      const oldUser = readJson<{ email?: string } | null>(OLD_USER_KEY, null);
      if (oldUser?.email?.toLowerCase() === email) {
        const oldSaved = readJson<string[]>(OLD_SAVED_KEY, []);
        localStorage.setItem(savedKey(email), JSON.stringify(oldSaved));
        localStorage.removeItem(OLD_USER_KEY);
        localStorage.removeItem(OLD_SAVED_KEY);
      }

      startSession(account);
      return null;
    } catch {
      return STORAGE_ERROR;
    }
  };

  /**
   * Confere as credenciais e inicia a sessão.
   *
   * @param rawEmail - E-mail digitado.
   * @param password - Senha digitada.
   * @returns `null` em caso de sucesso, ou a mensagem de erro.
   */
  const login = async (rawEmail: string, password: string) => {
    const email = rawEmail.trim().toLowerCase();
    try {
      const account = readJson<Record<string, Account>>(ACCOUNTS_KEY, {})[email];
      if (!account || (await hashPassword(password, account.salt)) !== account.passwordHash) {
        return "E-mail ou senha incorretos.";
      }
      startSession(account);
      return null;
    } catch {
      return STORAGE_ERROR;
    }
  };

  /**
   * Encerra a sessão. A conta e as vagas salvas são mantidas.
   */
  const logout = () => {
    setUser(null);
    setSavedIds([]);
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  /**
   * Salva a vaga ou a remove, se já estiver salva.
   *
   * @param jobId - Identificador da vaga.
   * @returns `false` se não houver usuária conectada; caso contrário, `true`.
   */
  const toggleSaveJob = (jobId: string): boolean => {
    if (!user) return false;
    const next = savedIds.includes(jobId)
      ? savedIds.filter((id) => id !== jobId)
      : [...savedIds, jobId];
    setSavedIds(next);
    try {
      localStorage.setItem(savedKey(user.email), JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
    return true;
  };

  /**
   * Indica se a vaga está salva pela usuária conectada.
   *
   * @param jobId - Identificador da vaga.
   * @returns `true` se estiver salva.
   */
  const isSaved = (jobId: string) => Boolean(user) && savedIds.includes(jobId);

  return (
    <PinkHubContext.Provider
      value={{
        ready,
        savedIds: visibleSavedIds,
        toggleSaveJob,
        isSaved,
        user,
        register,
        login,
        logout,
      }}
    >
      {children}
    </PinkHubContext.Provider>
  );
}

/**
 * Acessa o contexto da PinkHub.
 *
 * @returns Sessão, vagas salvas e ações de conta.
 * @throws Se for usado fora do {@link PinkHubProvider}.
 */
export function usePinkHub() {
  const ctx = useContext(PinkHubContext);
  if (!ctx) {
    throw new Error("usePinkHub deve ser usado dentro de PinkHubProvider");
  }
  return ctx;
}
