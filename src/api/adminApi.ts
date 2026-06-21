import { apiFetch } from "./client";

export const getAdminStats = async () => {
  const response = await apiFetch("/api/admin/stats");
  return response;
};