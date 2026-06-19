import { useMutation } from "@tanstack/react-query";
import apiClient from "../client";
import { useAuthStore } from "../../store/authStore";
import type { LoginResponse } from "../../types";

export function useLogin() {
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      const { data } = await apiClient.post<LoginResponse>("/auth/login", credentials);
      return data;
    },
    onSuccess: (data) => {
      setAuth(data.token, data.user);
    },
  });
}
