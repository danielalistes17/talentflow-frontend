import { create } from "zustand";

type CarbonTheme = "g10" | "g100";

interface ThemeState {
  theme: CarbonTheme;
  toggleTheme: () => void;
}

const stored = localStorage.getItem("tf_theme") as CarbonTheme | null;

export const useThemeStore = create<ThemeState>((set) => ({
  theme: stored === "g100" ? "g100" : "g10",
  toggleTheme: () =>
    set((state) => {
      const next = state.theme === "g10" ? "g100" : "g10";
      localStorage.setItem("tf_theme", next);
      return { theme: next };
    }),
}));
