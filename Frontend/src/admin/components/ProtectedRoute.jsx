
import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { isAdminLoggedIn, logoutAdmin } from "../../services/adminAuthService";

function ProtectedRoute() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    isAdminLoggedIn()
  );

  useEffect(() => {
    const handleSessionExpired = () => {
      logoutAdmin();
      setIsAuthenticated(false);
    };

    window.addEventListener(
      "admin:session-expired",
      handleSessionExpired
    );

    return () => {
      window.removeEventListener(
        "admin:session-expired",
        handleSessionExpired
      );
    };
  }, []);

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
