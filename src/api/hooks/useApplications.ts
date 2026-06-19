import { useQuery } from "@tanstack/react-query";
import apiClient from "../client";
import type { Application, SeatCandidate } from "../../types";

export function useMyApplications() {
  return useQuery({
    queryKey: ["myApplications"],
    queryFn: async () => {
      const { data } = await apiClient.get<Application[]>("/api/applications/mine");
      return data;
    },
  });
}

export function useSeatCandidates(seatId: string) {
  return useQuery({
    queryKey: ["seatCandidates", seatId],
    queryFn: async () => {
      const { data } = await apiClient.get<SeatCandidate[]>(`/api/seats/${seatId}/candidates`);
      return data;
    },
    enabled: !!seatId,
  });
}
