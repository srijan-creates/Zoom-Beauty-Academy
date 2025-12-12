import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");

  // If not authenticated, redirect to login
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // Parse user and check if they're an admin
  try {
    const parsedUser = JSON.parse(user);
    
    // If user is admin, redirect to admin dashboard
    if (parsedUser.role === "admin") {
      return <Navigate to="/admin" replace />;
    }
  } catch (error) {
    console.error("Error parsing user data:", error);
    return <Navigate to="/login" replace />;
  }

  // User is authenticated and not admin, allow access
  return <Outlet />;
};

export default ProtectedRoute;
