"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

interface PageChromeValue {
  title: string;
  setTitle: (title: string) => void;
}

const PageChromeContext = createContext<PageChromeValue | null>(null);

export function PageChromeProvider({ children }: { children: React.ReactNode }) {
  const [title, setTitleState] = useState("Vesttara Preview");
  const setTitle = useCallback((next: string) => {
    setTitleState(next || "Vesttara Preview");
  }, []);
  const value = useMemo(() => ({ title, setTitle }), [title, setTitle]);
  return (
    <PageChromeContext.Provider value={value}>
      {children}
    </PageChromeContext.Provider>
  );
}

export function usePageChrome() {
  const ctx = useContext(PageChromeContext);
  if (!ctx) throw new Error("usePageChrome must be used within PageChromeProvider");
  return ctx;
}

/** Registers the sticky top-bar title for the current page. */
export function useRegisterPageTitle(title: string) {
  const { setTitle } = usePageChrome();
  useEffect(() => {
    setTitle(title);
    return () => setTitle("Vesttara Preview");
  }, [title, setTitle]);
}
