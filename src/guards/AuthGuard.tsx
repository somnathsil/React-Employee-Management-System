import { Navigate, Outlet } from "react-router-dom";

const AuthGuard = () => {
  const user =
    JSON.parse(localStorage.getItem("authUser") || "null") ||
    JSON.parse(sessionStorage.getItem("authUser") || "null");

  // If user is already logged in → redirect to dashboard
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  // If not logged in → allow access to auth pages
  return <Outlet />;
};

export default AuthGuard;
