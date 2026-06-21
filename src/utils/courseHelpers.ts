import type { Course } from "../types/course";

export const getCategoryName = (category: Course["category"]) => {
  if (!category) return "No Category";
  if (typeof category === "string") return "Unassigned";
  return category.name || "No Category";
};