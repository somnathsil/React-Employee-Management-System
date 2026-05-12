import { useState } from "react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Mail, User } from "lucide-react";
import { registerUser } from "../../services/auth.service";
import { registerSchema, type RegisterFormData } from "../../validations";

const Registration = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();
  const [visiblePassword, setVisiblePassword] = useState<
    null | "current" | "new"
  >(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await registerUser(data);
      toast.success("Registration successful");
      navigate("/login");
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  return (
    <form
      className="auth-form-area w-112.5 mx-auto"
      onSubmit={handleSubmit(onSubmit)}
    >
      <figure className="auth-logo-block mb-1.5 w-26 mx-auto">
        <img
          className="w-full"
          src="./images/auth-logo.png"
          width="327"
          height="96"
          alt="logo"
        />
      </figure>
      <p className="text-white text-xl font-medium text-center mb-9">
        Employee Management
      </p>
      <h1>Registration</h1>
      <div className="auth-form-group">
        <label htmlFor="username">Username</label>
        <div
          className={`auth-formcontrol-wrapper ${
            errors.username ? "invalid-field" : ""
          }`}
        >
          <input
            {...register("username")}
            type="text"
            className="auth-formcontrol"
            placeholder="Enter your username"
            autoComplete="off"
          />
          <User
            size={20}
            className="text-gray-100 absolute right-5 top-1/2 -translate-y-1/2 opacity-70"
          />
        </div>
        {errors.username && (
          <div className="auth-error-block">
            <p>{errors.username.message}</p>
          </div>
        )}
      </div>
      <div className="auth-form-group">
        <label htmlFor="email">Email</label>
        <div
          className={`auth-formcontrol-wrapper ${
            errors.email ? "invalid-field" : ""
          }`}
        >
          <input
            {...register("email")}
            type="email"
            className="auth-formcontrol"
            placeholder="Enter your email"
            autoComplete="off"
          />
          <Mail
            size={18}
            className="text-gray-100 absolute right-5 top-1/2 -translate-y-1/2 opacity-70"
          />
        </div>
        {errors.email && (
          <div className="auth-error-block">
            <p>{errors.email.message}</p>
          </div>
        )}
      </div>
      <div className="auth-form-group">
        <label htmlFor="password">Password</label>
        <div
          className={`auth-formcontrol-wrapper ${
            errors.password ? "invalid-field" : ""
          }`}
        >
          <input
            {...register("password")}
            type={visiblePassword === "current" ? "text" : "password"}
            className="auth-formcontrol pr-20!"
            placeholder="Enter your password"
            autoComplete="off"
          />
          <button
            type="button"
            aria-label={
              visiblePassword === "current" ? "Hide password" : "Show password"
            }
            onClick={() =>
              setVisiblePassword((prev) =>
                prev === "current" ? null : "current",
              )
            }
            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-100 opacity-70 hover:opacity-100 cursor-pointer transition"
          >
            {visiblePassword === "current" ? (
              <EyeOff size={21} />
            ) : (
              <Eye size={21} />
            )}
          </button>
        </div>
        {errors.password && (
          <div className="auth-error-block">
            <p>{errors.password.message}</p>
          </div>
        )}
      </div>
      <div className="auth-form-group mb-3!">
        <label htmlFor="confirm_password">Confirm Password</label>
        <div
          className={`auth-formcontrol-wrapper ${
            errors.confirmPassword ? "invalid-field" : ""
          }`}
        >
          <input
            {...register("confirmPassword")}
            type={visiblePassword === "new" ? "text" : "password"}
            className="auth-formcontrol pr-20!"
            placeholder="Confirm your confirm password"
            autoComplete="off"
          />
          <button
            type="button"
            aria-label={
              visiblePassword === "new" ? "Hide password" : "Show password"
            }
            onClick={() =>
              setVisiblePassword((prev) => (prev === "new" ? null : "new"))
            }
            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-100 opacity-70 hover:opacity-100 cursor-pointer transition"
          >
            {visiblePassword === "new" ? (
              <EyeOff size={21} />
            ) : (
              <Eye size={21} />
            )}
          </button>
        </div>
        {errors.confirmPassword && (
          <div className="auth-error-block">
            <p>{errors.confirmPassword.message}</p>
          </div>
        )}
      </div>
      <button type="submit" className="auth-btn" disabled={isSubmitting}>
        {isSubmitting ? "Registering..." : "Submit"}
      </button>
      <p className="signup-text">
        Already have an account? <a onClick={() => navigate("/login")}>Login</a>
      </p>
      <p className="copyright-para">
        &copy; {currentYear} Employee Management System. All Rights Reserved.
      </p>
    </form>
  );
};
export default Registration;
