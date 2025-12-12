import { Navigate, Outlet } from "react-router-dom";

const AdminRoute = () => {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");

  // If not authenticated, redirect to login
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // Parse user and check if they're an admin
  try {
    const parsedUser = JSON.parse(user);
    
    // If user is not admin, redirect to unauthorized
    if (parsedUser.role !== "admin") {
      return <Navigate to="/unauthorized" replace />;
    }
  } catch (error) {
    console.error("Error parsing user data:", error);
    return <Navigate to="/login" replace />;
  }

  // User is authenticated and is admin, allow access
  return <Outlet />;
};

export default AdminRoute;
