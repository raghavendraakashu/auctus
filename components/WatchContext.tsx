"use client";

import { createContext, useContext, useState } from "react";

type WatchContextType = {
  frame: number;
  setFrame: (v: number) => void;
};

const WatchContext = createContext<WatchContextType | null>(null);

export function WatchProvider({ children }: { children: React.ReactNode }) {
  const [frame, setFrame] = useState(0);

  return (
    <WatchContext.Provider value={{ frame, setFrame }}>
      {children}
    </WatchContext.Provider>
  );
}

export function useWatch() {
  const ctx = useContext(WatchContext);
  if (!ctx) throw new Error("useWatch must be used inside WatchProvider");
  return ctx;
}
