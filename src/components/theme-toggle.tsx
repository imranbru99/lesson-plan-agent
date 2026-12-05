"use client";

import { useEffect, useState } from "react";
import { THEME_KEY } from "@/lib/constants";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    setTheme(current);
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    setTheme(next);
  }

  return (
    <button type="button" className="btn-ghost" onClick={toggle} aria-pressed={theme === "dark"}>
      {theme === "dark" ? "Chalk white" : "Green board"}
    </button>
  );
}
