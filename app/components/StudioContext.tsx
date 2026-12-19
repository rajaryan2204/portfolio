"use client";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";

const StudioContext = createContext<{
  theme: "light" | "dark";
  toggle: () => void;
}>({ theme: "light", toggle: () => {} });
export function StudioProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);
  useEffect(
    () => setDark(document.documentElement.classList.contains("dark")),
    [],
  );
  function toggle() {
    const next = document.documentElement.classList.toggle("dark");
    setDark(next);
    try {
      localStorage.setItem("raj-theme", next ? "dark" : "light");
    } catch {}
  }
  return (
    <StudioContext.Provider value={{ theme: dark ? "dark" : "light", toggle }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </StudioContext.Provider>
  );
}
export function useStudio() {
  return useContext(StudioContext);
}
