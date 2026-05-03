import { createContext, useContext, useState, useCallback, ReactNode } from "react";

interface WaitlistContextValue {
  isOpen: boolean;
  source: string;
  openWaitlist: (source?: string) => void;
  closeWaitlist: () => void;
}

const WaitlistContext = createContext<WaitlistContextValue | null>(null);

export function WaitlistProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [source, setSource] = useState("hero");

  const openWaitlist = useCallback((src = "hero") => {
    setSource(src);
    setIsOpen(true);
  }, []);

  const closeWaitlist = useCallback(() => setIsOpen(false), []);

  return (
    <WaitlistContext.Provider value={{ isOpen, source, openWaitlist, closeWaitlist }}>
      {children}
    </WaitlistContext.Provider>
  );
}

export function useWaitlist() {
  const ctx = useContext(WaitlistContext);
  if (!ctx) throw new Error("useWaitlist must be used within WaitlistProvider");
  return ctx;
}
