import { useState } from "react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPassword } from "../../services/auth.service";
import SuccessDialog from "./../../components/SuccessDialog";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  resetPasswordSchema,
  type ResetPasswordFormData,
} from "../../validations";

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentYear = new Date().getFullYear();
  const [showSuccess, setShowSuccess] = useState(false);

  // controls password visibility
  const [visiblePassword, setVisiblePassword] = useState<
    null | "new" | "confirm"
  >(null);

  // 🔐 PROTECTION LOGIC
  // allow access only if coming from OTP page
  const allowed =
    location.state?.fromOtp || localStorage.getItem("reset_password_allowed");

  if (!allowed) {
    // direct URL access blocked
    return <Navigate to="/forgot-password" replace />;
  }

  // react-hook-form setup with zod validation
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  // 🔑 submit handler
  const onSubmit = async (data: ResetPasswordFormData) => {
    try {
      // get email saved after OTP verification
      const email = localStorage.getItem("reset_password_email");

      if (!email) {
        toast.error("Session expired. Please try again.");
        navigate("/forgot-password", { replace: true });
        return;
      }

      // call reset API
      await resetPassword(data.newPassword);

      // 🧹 cleanup after success
      localStorage.removeItem("reset_password_email");
      localStorage.removeItem("reset_password_allowed");

      // toast.success("Password reset successfully");
      // show success dialog instead of toast
      // navigate("/login", { replace: true });
      setShowSuccess(true);
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  return (
    <>
      <form
        className="auth-form-area w-112.5 mx-auto"
        onSubmit={handleSubmit(onSubmit)}
      >
        {/* Logo */}
        <figure className="auth-logo-block mb-1.5 w-26 mx-auto">
          <img className="w-full" src="./images/auth-logo.png" alt="logo" />
        </figure>

        <p className="text-white text-xl font-medium text-center mb-9">
          Employee Management
        </p>

        <h1>Reset Password</h1>

        {/* NEW PASSWORD */}
        <div className="auth-form-group">
          <label>New Password</label>
          <div
            className={`auth-formcontrol-wrapper ${
              errors.newPassword ? "invalid-field" : ""
            }`}
          >
            <input
              {...register("newPassword")}
              type={visiblePassword === "new" ? "text" : "password"}
              className="auth-formcontrol pr-20!"
              placeholder="Enter new password"
              autoComplete="off"
            />
            <button
              type="button"
              onClick={() =>
                setVisiblePassword((prev) => (prev === "new" ? null : "new"))
              }
              className="absolute right-5 top-1/2 -translate-y-1/2"
            >
              {visiblePassword === "new" ? <EyeOff /> : <Eye />}
            </button>
          </div>
          {errors.newPassword && (
            <div className="auth-error-block">
              <p>{errors.newPassword.message}</p>
            </div>
          )}
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="auth-form-group mb-3!">
          <label>Confirm Password</label>
          <div
            className={`auth-formcontrol-wrapper ${
              errors.confirmPassword ? "invalid-field" : ""
            }`}
          >
            <input
              {...register("confirmPassword")}
              type={visiblePassword === "confirm" ? "text" : "password"}
              className="auth-formcontrol pr-20!"
              placeholder="Confirm password"
              autoComplete="off"
            />
            <button
              type="button"
              onClick={() =>
                setVisiblePassword((prev) =>
                  prev === "confirm" ? null : "confirm",
                )
              }
              className="absolute right-5 top-1/2 -translate-y-1/2"
            >
              {visiblePassword === "confirm" ? <EyeOff /> : <Eye />}
            </button>
          </div>
          {errors.confirmPassword && (
            <div className="auth-error-block">
              <p>{errors.confirmPassword.message}</p>
            </div>
          )}
        </div>

        <button type="submit" className="auth-btn" disabled={isSubmitting}>
          Submit
        </button>

        <p
          className="signup-text cursor-pointer"
          onClick={() => navigate("/login")}
        >
          Back to login
        </p>

        <p className="copyright-para mt-28!">
          &copy; {currentYear} Employee Management System. All Rights Reserved.
        </p>
      </form>
      {/* ✅ SUCCESS DIALOG (INSIDE RETURN) */}
      <SuccessDialog
        open={showSuccess}
        onClose={() => navigate("/login", { replace: true })}
      />
    </>
  );
};

export default ResetPassword;
