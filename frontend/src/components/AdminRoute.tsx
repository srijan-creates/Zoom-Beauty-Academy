import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

const AdminRoute = () => {
  const { isAuthenticated, user } = useSelector((state: RootState) => state.user);

  // If not authenticated, redirect to login
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  // If user is not admin, redirect to unauthorized
  if (user.role !== "admin") {
    return <Navigate to="/unauthorized" replace />;
  }

  // User is authenticated and is admin, allow access
  return <Outlet />;
};

export default AdminRoute;
