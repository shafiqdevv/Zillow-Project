
import { Navigate, Outlet } from "react-router-dom";
import { isAdminLoggedIn } from "../../services/adminAuthService";

function ProtectedRoute() {
  const isAuthenticated = isAdminLoggedIn();

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
