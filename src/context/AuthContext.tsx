// /* eslint-disable react-refresh/only-export-components */
// import { createContext, useContext, useEffect, useState } from "react";
// import { apiFetch } from "../api/client";

// type User = {
//   _id: string;
//   name: string;
//   email: string;
//   role: "user" | "admin";
// };

// type AuthContextType = {
//   user: User | null;
//   loading: boolean;
//   login: (email: string, password: string) => Promise<User>;
//   register: (name: string, email: string, password: string) => Promise<User>;
//   logout: () => void;
//   updateUser: (user: User) => void;
// };

// const AuthContext = createContext<AuthContextType | null>(null);

// export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true);

//   // restore session
//   useEffect(() => {
//     const init = async () => {
//       const token = localStorage.getItem("token");

//       if (!token) {
//         setLoading(false);
//         return;
//       }

//       try {
//         const me = await apiFetch<{ user: User }>("/api/auth/me");
// setUser(me.user);
//       } catch {
//         localStorage.removeItem("token");
//         setUser(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     init();
//   }, []);

//   const login = async (email: string, password: string) => {
//   const data = await apiFetch<{
//     token: string;
//     user: User;
//   }>("/api/auth/login", {
//     method: "POST",
//     body: JSON.stringify({ email, password }),
//   });

//   localStorage.setItem("token", data.token);
//   setUser(data.user);

//   return data.user;
// };

//   const register = async (name: string, email: string, password: string) => {
//   const data = await apiFetch<{
//     token: string;
//     user: User;
//   }>("/api/auth/register", {
//     method: "POST",
//     body: JSON.stringify({ name, email, password }),
//   });

//   localStorage.setItem("token", data.token);
//   setUser(data.user);

//   return data.user;
// };

//   const logout = () => {
//     localStorage.removeItem("token");
//     setUser(null);
//   };

// const updateUser = (updatedUser: User) => {
//   setUser(updatedUser);
// };
  
//   return (
//     <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


// export const useAuth = () => {
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
//   return ctx;
// };

// /* eslint-disable react-refresh/only-export-components */
// import { createContext, useContext, useEffect, useState } from "react";
// import { apiFetch } from "../api/client";

// type User = {
//   _id: string;
//   name: string;
//   email: string;
//   role: "user" | "admin";
// };

// type AuthContextType = {
//   user: User | null;
//   loading: boolean;
//   login: (email: string, password: string) => Promise<User>;
//   register: (name: string, email: string, password: string) => Promise<User>;
//   logout: () => void;
//   updateUser: (user: User) => void;
// };

// const AuthContext = createContext<AuthContextType | null>(null);

// export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
//   const [user, setUser] = useState<User | null>(null);
//   const [loading, setLoading] = useState(true);

//   // restore session
//   useEffect(() => {
//     const init = async () => {
//       const token = localStorage.getItem("token");

//       if (!token) {
//         setLoading(false);
//         return;
//       }

//       try {
//         const me = await apiFetch<User>("/api/auth/me");
//         setUser(me);
//       } catch {
//         localStorage.removeItem("token");
//         setUser(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     init();
//   }, []);

//   const login = async (email: string, password: string) => {
//   const data = await apiFetch<{
//     token: string;
//     user: User;
//   }>("/api/auth/login", {
//     method: "POST",
//     body: JSON.stringify({ email, password }),
//   });

//   localStorage.setItem("token", data.token);
//   setUser(data.user);

//   return data.user;
// };

//   const register = async (name: string, email: string, password: string) => {
//   const data = await apiFetch<{
//     token: string;
//     user: User;
//   }>("/api/auth/register", {
//     method: "POST",
//     body: JSON.stringify({ name, email, password }),
//   });

//   localStorage.setItem("token", data.token);
//   setUser(data.user);

//   return data.user;
// };

//   const logout = () => {
//     localStorage.removeItem("token");
//     setUser(null);
//   };

// const updateUser = (updatedUser: User) => {
//   setUser(updatedUser);
// };
  
//   return (
//     <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


// export const useAuth = () => {
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
//   return ctx;
// };

/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { apiFetch } from "../api/client";

type User = {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (name: string, email: string, password: string) => Promise<User>;
  logout: () => void;
  updateUser: (user: User) => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // AUTO RESTORE SESSION
  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const me = await apiFetch<User>("/api/auth/me");
        setUser(me);
      } catch {
        localStorage.removeItem("token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  // LOGIN
  const login = async (email: string, password: string) => {
    const data = await apiFetch<{
      token: string;
      user: User;
    }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    localStorage.setItem("token", data.token);
    setUser(data.user);

    return data.user;
  };

  // REGISTER
  const register = async (name: string, email: string, password: string) => {
    const data = await apiFetch<{
      token: string;
      user: User;
    }>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });

    localStorage.setItem("token", data.token);
    setUser(data.user);

    return data.user;
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  // MANUAL UPDATE
  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};