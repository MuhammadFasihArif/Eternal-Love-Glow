import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertLoveNote, type InsertCoupon, type InsertMemory } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

// ============================================
// LOVE NOTES
// ============================================

export function useLoveNotes() {
  return useQuery({
    queryKey: [api.loveNotes.list.path],
    queryFn: async () => {
      const res = await fetch(api.loveNotes.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch love notes");
      return api.loveNotes.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateLoveNote() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertLoveNote) => {
      const res = await fetch(api.loveNotes.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to create love note");
      return api.loveNotes.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.loveNotes.list.path] });
      toast({
        title: "Sent with love! 💌",
        description: "Your love note has been added to the collection.",
      });
    },
  });
}

// ============================================
// COUPONS
// ============================================

export function useCoupons() {
  return useQuery({
    queryKey: [api.coupons.list.path],
    queryFn: async () => {
      const res = await fetch(api.coupons.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch coupons");
      return api.coupons.list.responses[200].parse(await res.json());
    },
  });
}

export function useRedeemCoupon() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.coupons.redeem.path, { id });
      const res = await fetch(url, {
        method: "PATCH",
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to redeem coupon");
      return api.coupons.redeem.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [api.coupons.list.path] });
      toast({
        title: "Coupon Redeemed! 🎉",
        description: `Enjoy your ${data.title}!`,
      });
    },
  });
}

// ============================================
// MEMORIES
// ============================================

export function useMemories() {
  return useQuery({
    queryKey: [api.memories.list.path],
    queryFn: async () => {
      const res = await fetch(api.memories.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch memories");
      return api.memories.list.responses[200].parse(await res.json());
    },
  });
}

export function useUpdateMemory() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertMemory> }) => {
      const url = buildUrl(api.memories.update.path, { id });
      const res = await fetch(url, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to update memory");
      return api.memories.update.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.memories.list.path] });
      toast({
        title: "Memory Updated! ✨",
        description: "Your memory has been successfully updated.",
      });
    },
    onError: () => {
      toast({
        title: "Update Failed",
        description: "Could not update the memory. Please try again.",
        variant: "destructive",
      });
    },
  });
}

