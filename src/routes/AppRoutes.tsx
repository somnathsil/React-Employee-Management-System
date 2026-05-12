import { Routes, Route, Navigate } from "react-router-dom";
import AuthRoutes from "./AuthRoutes";
import AdminRoutes from "./AdminRoutes";
import Forbidden from "../pages/common/Forbidden";
import NotFound from "../pages/common/Notfound";

const AppRoutes = () => {
  const user =
    JSON.parse(localStorage.getItem("authUser") || "null") ||
    JSON.parse(sessionStorage.getItem("authUser") || "null");

  return (
    <Routes>
      {/* ✅ Root route fix */}
      <Route
        path="/"
        element={<Navigate to={user ? "/dashboard" : "/login"} replace />}
      />

      {AuthRoutes}
      {AdminRoutes}

      {/* 403 (optional if added) */}
      <Route path="/403" element={<Forbidden />} />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
