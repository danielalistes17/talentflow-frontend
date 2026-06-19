import { useQuery } from "@tanstack/react-query";
import apiClient from "../client";
import { useAuthStore } from "../../store/authStore";
import type { EmployeeProfile, EmployeeCv } from "../../types";

export function useMyProfile() {
  const serial = useAuthStore((s) => s.user?.serial);

  return useQuery({
    queryKey: ["myProfile", serial],
    queryFn: async () => {
      const [profileRes, cvRes] = await Promise.allSettled([
        apiClient.get<EmployeeProfile>(`/w3/employees/${serial}`),
        apiClient.get<EmployeeCv>(`/w3/cv/${serial}`),
      ]);

      const profile = profileRes.status === "fulfilled" ? profileRes.value.data : null;
      const cv = cvRes.status === "fulfilled" ? cvRes.value.data : null;

      return { profile, cv };
    },
    enabled: !!serial,
  });
}
