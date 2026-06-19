import { create } from "zustand";
import type { AuthUser } from "../types";

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  setAuth: (token: string, user: AuthUser) => void;
  logout: () => void;
}

function decodeToken(token: string): { serial: string; role: string; exp: number } | null {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload!));
  } catch {
    return null;
  }
}

const stored = localStorage.getItem("tf_token");
const storedUser = localStorage.getItem("tf_user");

let initialToken: string | null = null;
let initialUser: AuthUser | null = null;

if (stored && storedUser) {
  const decoded = decodeToken(stored);
  if (decoded && decoded.exp * 1000 > Date.now()) {
    initialToken = stored;
    initialUser = JSON.parse(storedUser);
  } else {
    localStorage.removeItem("tf_token");
    localStorage.removeItem("tf_user");
  }
}

export const useAuthStore = create<AuthState>((set) => ({
  token: initialToken,
  user: initialUser,
  setAuth: (token, user) => {
    localStorage.setItem("tf_token", token);
    localStorage.setItem("tf_user", JSON.stringify(user));
    set({ token, user });
  },
  logout: () => {
    localStorage.removeItem("tf_token");
    localStorage.removeItem("tf_user");
    set({ token: null, user: null });
  },
}));
