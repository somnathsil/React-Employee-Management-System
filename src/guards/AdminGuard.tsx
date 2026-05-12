import { Navigate, Outlet, useLocation } from "react-router-dom";

const AdminGuard = () => {
  const location = useLocation();

  const user =
    JSON.parse(localStorage.getItem("authUser") || "null") ||
    JSON.parse(sessionStorage.getItem("authUser") || "null");

  // Not logged in
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  // Logged in but NOT admin
  // if (user.role !== "admin") {
  //   return <Navigate to="/403" replace />;
  // }

  // Allowed
  return <Outlet />;
};

export default AdminGuard;
