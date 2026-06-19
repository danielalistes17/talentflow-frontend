import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../client";
import type { SeatMatchesResponse, SeatSearchResult, SeatDetail } from "../../types";

export function useSeatMatches() {
  return useQuery({
    queryKey: ["seatMatches"],
    queryFn: async () => {
      const { data } = await apiClient.get<SeatMatchesResponse>("/api/seats/matches");
      return data;
    },
  });
}

export function useSeatSearch(query: string) {
  return useQuery({
    queryKey: ["seatSearch", query],
    queryFn: async () => {
      const { data } = await apiClient.get<SeatSearchResult[]>("/api/seats/search", {
        params: { q: query },
      });
      return data;
    },
    enabled: query.trim().length > 0,
  });
}

export function useSeatDetail(seatId: string) {
  return useQuery({
    queryKey: ["seatDetail", seatId],
    queryFn: async () => {
      const { data } = await apiClient.get<SeatDetail>(`/prom/seats/${seatId}`);
      return data;
    },
    enabled: !!seatId,
  });
}

export function useApplyToSeat() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (seatId: string) => {
      const { data } = await apiClient.post("/api/applications", { seat_id: seatId });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myApplications"] });
    },
  });
}
