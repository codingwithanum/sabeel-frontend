// import { apiFetch } from "./client";
// import type { Course } from "../types/course";

// // If you don't have Enrollment type yet, we define a minimal one here
// export interface Enrollment {
//   _id: string;
//   user: string | { _id: string; name: string; email: string };
//   course: Course;
//   enrolledAt: string;
// }

// // -----------------------------
// // ENROLL IN COURSE
// // -----------------------------
// export const enrollInCourse = async (courseId: string) => {
//   return apiFetch<{ message: string; data: Enrollment }>(
//     "/api/enrollments",
//     {
//       method: "POST",
//       body: JSON.stringify({ courseId }),
//     }
//   );
// };

// // -----------------------------
// // GET MY COURSES
// // -----------------------------
// export const getMyCourses = async (): Promise<Enrollment[]> => {
//   const res = await apiFetch<{
//     success: boolean;
//     enrollments: Enrollment[];
//   }>("/api/enrollments/my");

//   return res.enrollments;
// };

// // -----------------------------
// // UNENROLL FROM COURSE
// // -----------------------------
// export const unenrollCourse = async (courseId: string) => {
//   return apiFetch<{ message: string }>(
//     `/api/enrollments/${courseId}`,
//     {
//       method: "DELETE",
//     }
//   );
// };


import { apiFetch } from "./client";
import type { Course } from "../types/course";

export interface Enrollment {
  _id: string;
  user: string | { _id: string; name: string; email: string };
  course: Course;
  status?: string;
  progress?: number;
  enrolledAt: string;
}

// ENROLL IN COURSE
export const enrollInCourse = async (courseId: string) => {
  const res = await apiFetch<{
    success: boolean;
    message: string;
    data: Enrollment;
  }>("/api/enrollments", {
    method: "POST",
    body: JSON.stringify({ courseId }),
  });

  return res.data;
};

// GET MY COURSES
export const getMyCourses = async (): Promise<Enrollment[]> => {
  const res = await apiFetch<{
    success: boolean;
    data: Enrollment[];
  }>("/api/enrollments/my");

  return res.data;
};

// UNENROLL COURSE
export const unenrollCourse = async (courseId: string) => {
  return apiFetch<{ success: boolean; message: string }>(
    `/api/enrollments/${courseId}`,
    {
      method: "DELETE",
    }
  );
};