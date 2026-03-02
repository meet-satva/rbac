import { Navigate, Outlet } from "react-router-dom";

export const PublicRoute = () => {
  const localPersist = localStorage.getItem("persist:root");
  const token = localStorage.getItem("token");

  if (localPersist && token) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
};