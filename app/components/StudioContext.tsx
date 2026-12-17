"use client";

import React, { createContext, useContext, useEffect } from "react";

interface StudioContextValue {
  theme: "dark";
}

const StudioContext = createContext<StudioContextValue>({
  theme: "dark",
});

export function StudioProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add("dark");
    try {
      localStorage.removeItem("raj-signal-theme");
    } catch {
      // Ignore storage failures
    }
  }, []);

  return (
    <StudioContext.Provider value={{ theme: "dark" }}>
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  return useContext(StudioContext);
}
