import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertCorrosion } from "@shared/routes";

// GET /api/corrosion
export function useCorrosionHistory() {
  return useQuery({
    queryKey: [api.corrosion.list.path],
    queryFn: async () => {
      const res = await fetch(api.corrosion.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch history");
      return api.corrosion.list.responses[200].parse(await res.json());
    },
  });
}

// POST /api/corrosion
export function useCreateCalculation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertCorrosion) => {
      const res = await fetch(api.corrosion.create.path, {
        method: api.corrosion.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.corrosion.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to save calculation");
      }
      return api.corrosion.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.corrosion.list.path] });
    },
  });
}
