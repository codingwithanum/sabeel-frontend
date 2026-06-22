// import { Navigate } from "react-router-dom";
// import { useAuth } from "./context/AuthContext";

// export default function AdminRoute({ children }: { children: React.ReactNode }) {
//   const { user, loading } = useAuth();

//   // ✅ show loading instead of blank screen
//   if (loading) {
//     return <div>Loading...</div>;
//   }

//   // ❌ not logged in → login page
//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   // ❌ not admin → home page
//   if (user.role !== "admin") {
//     return <Navigate to="/" replace />;
//   }

//   // ✅ allowed
//   return children;
// }


import { Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

export default function AdminRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}