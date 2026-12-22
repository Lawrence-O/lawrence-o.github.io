"use client";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";
const current = (): Theme =>
  (document.documentElement.dataset.theme as Theme) ||
  (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);
  useEffect(() => setTheme(current()), []);
  const flip = () => {
    const next: Theme = current() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    setTheme(next);
  };
  return (
    <button className="theme-toggle" onClick={flip}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={theme === "dark" ? "Light mode" : "Dark mode"}>
      {theme === null ? "" : theme === "dark" ? "☀" : "☾"}
    </button>
  );
}
