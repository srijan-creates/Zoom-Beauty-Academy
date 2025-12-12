import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import * as Components from "../constants/index";

const PublicLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if user is admin
    const user = localStorage.getItem("user");
    
    if (user) {
      try {
        const parsedUser = JSON.parse(user);
        
        // If admin is trying to access public routes (except login/register), redirect to admin
        if (parsedUser.role === "admin") {
          const allowedPublicRoutes = ["/login", "/registration", "/verify", "/resend-verification"];
          const isAllowedRoute = allowedPublicRoutes.some(route => location.pathname.startsWith(route));
          
          if (!isAllowedRoute) {
            navigate("/admin", { replace: true });
          }
        }
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    }
  }, [location.pathname, navigate]);

  return (
    <>
      <Components.ScrollOnTopReload />
      <Components.Navbar />
      <Outlet />
      <Components.Whatsapp />
      <Components.Footer />
    </>
  );
};

export default PublicLayout;
