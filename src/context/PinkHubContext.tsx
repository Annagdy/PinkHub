"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface UserProfile {
  name: string;
  email: string;
  area?: string;
  preferredModality?: string;
  bio?: string;
}

interface PinkHubContextValue {
  savedIds: string[];
  toggleSaveJob: (jobId: string) => boolean;
  isSaved: (jobId: string) => boolean;
  user: UserProfile | null;
  loginMock: (name: string, email: string) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  logoutMock: () => void;
}

const PinkHubContext = createContext<PinkHubContextValue | undefined>(undefined);

const SAVED_KEY = "pinkhub_saved_jobs";
const USER_KEY = "pinkhub_user";

export function PinkHubProvider({ children }: { children: React.ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    try {
      const rawSaved = localStorage.getItem(SAVED_KEY);
      if (rawSaved) setSavedIds(JSON.parse(rawSaved));
      const rawUser = localStorage.getItem(USER_KEY);
      if (rawUser) setUser(JSON.parse(rawUser));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const toggleSaveJob = (jobId: string): boolean => {
    if (!user) {
      return false;
    }
    setSavedIds((prev) => {
      const next = prev.includes(jobId)
        ? prev.filter((id) => id !== jobId)
        : [...prev, jobId];
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
    return true;
  };

  const isSaved = (jobId: string) => Boolean(user) && savedIds.includes(jobId);

  const loginMock = (name: string, email: string) => {
    const profile: UserProfile = {
      name: name.trim() || "Candidata",
      email: email.trim(),
      area: "Tecnologia",
      preferredModality: "Remoto",
      bio: "",
    };
    setUser(profile);
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...updates };
      try {
        localStorage.setItem(USER_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const logoutMock = () => {
    setUser(null);
    try {
      localStorage.removeItem(USER_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <PinkHubContext.Provider
      value={{
        savedIds,
        toggleSaveJob,
        isSaved,
        user,
        loginMock,
        updateProfile,
        logoutMock,
      }}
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
