"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface UserProfile {
  nickname: string;
  email: string;
}

interface Account extends UserProfile {
  salt: string;
  passwordHash: string;
}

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

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

const toHex = (bytes: Uint8Array) =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");

// A senha nunca é salva em texto puro: guardamos só o hash PBKDF2 com salt.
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

export function PinkHubProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);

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

  const logout = () => {
    setUser(null);
    setSavedIds([]);
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  };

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

  const isSaved = (jobId: string) => Boolean(user) && savedIds.includes(jobId);

  return (
    <PinkHubContext.Provider
      value={{ ready, savedIds, toggleSaveJob, isSaved, user, register, login, logout }}
    >
      {children}
    </PinkHubContext.Provider>
  );
}

export function usePinkHub() {
  const ctx = useContext(PinkHubContext);
  if (!ctx) {
    throw new Error("usePinkHub deve ser usado dentro de PinkHubProvider");
  }
  return ctx;
}
