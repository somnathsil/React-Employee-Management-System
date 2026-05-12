import { Route } from "react-router-dom";
import AuthLayout from "../layouts/auth/AuthLayout";
import {
  Registration,
  Login,
  ForgotPassword,
  EnterOtp,
  ResetPassword,
} from "../pages/auth";
import AuthGuard from "../guards/AuthGuard";

const AuthRoutes = (
  <Route element={<AuthGuard />}>
    <Route element={<AuthLayout />}>
      <Route path="/registration" element={<Registration />}></Route>
      <Route path="/login" element={<Login />}></Route>
      <Route path="/forgot-password" element={<ForgotPassword />}></Route>
      <Route path="/enter-otp" element={<EnterOtp />}></Route>
      <Route path="/reset-password" element={<ResetPassword />}></Route>
    </Route>
  </Route>
);

export default AuthRoutes;
