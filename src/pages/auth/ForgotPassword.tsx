import "./style/AuthStyle.scss";
import { Mail } from "lucide-react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormData,
} from "../../validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPassword } from "../../services/auth.service";

const ForgorPassword = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      await forgotPassword(data.email);
      toast.success("OTP sent successfully");
      navigate(`/enter-otp?email=${encodeURIComponent(data.email)}`, {
        state: { fromForgotPassword: true },
      });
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
      <h1>Forgot Password</h1>
      <div className="auth-form-group mb-5!">
        <label htmlFor="email">Email</label>
        <div
          className={`auth-formcontrol-wrapper ${
            errors.email ? "invalid-field" : ""
          }`}
        >
          <input
            {...register("email")}
            id="email"
            type="username"
            className="auth-formcontrol"
            placeholder="Enter your email"
            autoComplete="off"
          />
          <Mail
            size={18}
            className="text-gray-100 absolute right-5 top-1/2 -translate-y-1/2"
          />
        </div>
        {errors.email && (
          <div className="auth-error-block">
            <p>{errors.email.message}</p>
          </div>
        )}
      </div>
      <button type="submit" className="auth-btn" disabled={isSubmitting}>
        {isSubmitting ? "Logging in..." : "Submit"}
      </button>
      <p
        className="signup-text cursor-pointer hover:text-secondary!"
        onClick={() => navigate("/login")}
      >
        Back to login
      </p>
      <p className="copyright-para mt-28!">
        &copy; {currentYear} Employee Management System. All Rights Reserved.
      </p>
    </form>
  );
};

export default ForgorPassword;
