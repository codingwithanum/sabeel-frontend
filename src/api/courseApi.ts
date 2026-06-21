import { apiFetch } from "./client";
import type { Course } from "../types/course";

export type CoursePayload = Omit<Course, "_id">;

export const getCourses = async (): Promise<Course[]> => {
  return apiFetch<Course[]>("/api/courses");
};

export const getCourseById = async (
  id: string
): Promise<Course> => {
  return apiFetch<Course>(`/api/courses/${id}`);
};

export const createCourse = async (
  data: CoursePayload
): Promise<Course> => {
  return apiFetch<Course>("/api/courses", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const updateCourse = async (
  id: string,
  data: Partial<Course>
) => {
  return apiFetch(`/api/courses/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
};

export const deleteCourse = async (id: string) => {
  return apiFetch(`/api/courses/${id}`, {
    method: "DELETE",
  });
};