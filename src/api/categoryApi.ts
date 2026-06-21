import { apiFetch } from "./client";
import type { Category } from "../types/category";

export const getCategories = () =>
  apiFetch<Category[]>("/api/categories");

export const createCategory = (
  data: Omit<Category, "_id">
) =>
  apiFetch<Category>("/api/categories", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const updateCategory = (
  id: string,
  data: Omit<Category, "_id">
) =>
  apiFetch(`/api/categories/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const deleteCategory = (
  id: string
) =>
  apiFetch(`/api/categories/${id}`, {
    method: "DELETE",
  });