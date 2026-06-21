import { apiFetch } from "./client";

/* CREATE USER */
export const createUser = async (data: {
  name: string;
  email: string;
  password: string;
  role?: string;
}) => {
  return apiFetch("/api/users/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

/* GET USERS */
export const getUsers = async () => {
  return apiFetch("/api/users");
};

/* DELETE USER */
export const deleteUser = async (id: string) => {
  return apiFetch(`/api/users/${id}`, {
    method: "DELETE",
  });
};

/* UPDATE ROLE */
export const updateUserRole = async (
  id: string,
  role: string
) => {
  return apiFetch(`/api/users/${id}/role`, {
    method: "PATCH",
    body: JSON.stringify({ role }),
  });
};

export const getUserDashboardStats = async () => {
  return apiFetch<{
    name: string;
    email: string;
    enrolledCourses: number;
    completedCourses: number;
    certificatesEarned: number;
  }>("/api/users/dashboard");
};

/* update USER profile on user dashboard */
export const updateMyProfile = async (data: {
  name: string;
  email: string;
}) => {
  return apiFetch<{
    user: {
      id: string;
      name: string;
      email: string;
      role?: string;
    };
  }>("/api/users/me", {
    method: "PUT",
    body: JSON.stringify(data),
  });
};