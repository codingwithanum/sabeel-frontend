import { apiFetch } from "./client";
import type { Teacher } from "../types/teacher";

// READ
export const getTeachers = () =>
  apiFetch<Teacher[]>("/api/teachers");

export const getTeacherById = (id: string) =>
  apiFetch<Teacher>(`/api/teachers/${id}`);

// CREATE
export const createTeacher = (data: Teacher) =>
  apiFetch<Teacher>("/api/teachers", {
    method: "POST",
    body: JSON.stringify(data),
  });

// UPDATE
export const updateTeacher = (id: string, data: Teacher) =>
  apiFetch<Teacher>(`/api/teachers/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

// DELETE
export const deleteTeacher = (id: string) =>
  apiFetch(`/api/teachers/${id}`, {
    method: "DELETE",
  });