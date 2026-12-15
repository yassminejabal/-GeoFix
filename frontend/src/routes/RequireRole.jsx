import { Navigate, Outlet } from "react-router-dom";
import { getSession } from "../utils/auth";

export default function RequireRole({ role }) {
  const user = getSession();

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== role) {
    return <Navigate to={user.role === "technicien" ? "/technician" : "/client"} replace />;
  }
  return <Outlet />;
}