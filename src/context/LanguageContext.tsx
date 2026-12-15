"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Language = "en" | "es";

const STORAGE_KEY = "sbr_language";
const CHANGE_EVENT = "sbr-language-change";

type StoredState = "en" | "es" | "unset" | "ssr";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function getSnapshot(): StoredState {
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    if (val === "en" || val === "es") return val;
    return "unset";
  } catch {
    return "en";
  }
}

function getServerSnapshot(): StoredState {
  return "ssr";
}

interface LanguageContextValue {
  language: Language;
  hasChosenLanguage: boolean;
  showEntryModal: boolean;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const stored = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const language: Language = stored === "es" ? "es" : "en";
  const hasChosenLanguage = stored === "en" || stored === "es";
  const showEntryModal = stored === "unset";

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota / private mode restrictions
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        language,
        hasChosenLanguage,
        showEntryModal,
        setLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
