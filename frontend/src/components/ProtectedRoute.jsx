import { Navigate, Outlet } from "react-router-dom";

export const ProtectedRoute = ({ permissionsNeeded }) => {
  const localPersist = localStorage.getItem("persist:root");
  const token = localStorage.getItem("token");

  if (!localPersist || !token) return <Navigate to="/login" replace />;

  let decoded = null;
  try {
    decoded = JSON.parse(atob(token.split(".")[1]));
  } catch {
    return <Navigate to="/login" replace />;
  }

  if (permissionsNeeded) {
    const hasPermission = permissionsNeeded.every((module) => {
      return decoded.permissions?.[module.module]?.includes(module.action);
    });
    if (!hasPermission) return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};