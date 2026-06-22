import { apiFetch } from "./client";

// LOGIN
export const loginUser = async (email: string, password: string) => {
  return apiFetch("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
};

// REGISTER
export const registerUser = async (data: {
  name: string;
  email: string;
  password: string;
}) => {
  return apiFetch("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
};