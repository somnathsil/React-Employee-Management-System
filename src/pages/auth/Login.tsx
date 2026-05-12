import "./style/AuthStyle.scss";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginUser } from "../../services/auth.service";
import { loginSchema, type LoginFormData } from "../../validations";

const Login = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  useEffect(() => {
    const rememberedEmail = localStorage.getItem("rememberEmail");
    const rememberedPassword = localStorage.getItem("rememberPassword");
    const rememberMe = localStorage.getItem("rememberMe");

    if (rememberedEmail) {
      setValue("email", rememberedEmail);
    }
    if (rememberedPassword) {
      setValue("password", rememberedPassword);
    }

    if (rememberMe) {
      setValue("rememberMe", true);
    }
  }, [setValue]);

  const onSubmit = async (data: LoginFormData) => {
    const { rememberMe, ...credentials } = data;

    try {
      const user = await loginUser(credentials);

      // ✅ Always store login session
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("authUser", JSON.stringify(user));

      // remember email
      if (rememberMe) {
        localStorage.setItem("rememberEmail", credentials.email);
        localStorage.setItem("rememberPassword", credentials.password);
        localStorage.setItem("rememberMe", "true");
      } else {
        localStorage.removeItem("rememberEmail");
        localStorage.removeItem("rememberPassword");
        localStorage.removeItem("rememberMe");
      }

      toast.success("Login successful");

      // ✅ redirect after login
      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error("Invalid email or password");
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
      <h1>Login</h1>
      <div className="auth-form-group">
        <label htmlFor="email">Email</label>
        <div
          className={`auth-formcontrol-wrapper ${
            errors.email ? "invalid-field" : ""
          }`}
        >
          <input
            {...register("email")}
            id="email"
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
      <div className="auth-form-group mb-3!">
        <label htmlFor="password">Password</label>
        <div
          className={`auth-formcontrol-wrapper ${
            errors.password ? "invalid-field" : ""
          }`}
        >
          <input
            {...register("password")}
            id="password"
            type={showPassword ? "text" : "password"}
            className="auth-formcontrol pr-20!"
            placeholder="Enter your password"
            autoComplete="off"
          />
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-100 opacity-70 hover:opacity-100 cursor-pointer transition"
          >
            {showPassword ? <EyeOff size={21} /> : <Eye size={21} />}
          </button>
        </div>
        {errors.password && (
          <div className="auth-error-block">
            <p>{errors.password.message}</p>
          </div>
        )}
      </div>
      <div className="auth-checkbox">
        <label htmlFor="remember-me" className="checkbox-wrapper">
          <input id="remember-me" type="checkbox" {...register("rememberMe")} />
          <span className="checkmark"></span>
          Remember me
        </label>
        <a
          className="back-to-link"
          onClick={() => navigate("/forgot-password")}
        >
          Forgot Password?
        </a>
      </div>
      <button type="submit" className="auth-btn" disabled={isSubmitting}>
        {isSubmitting ? "Logging in..." : "Submit"}
      </button>
      <p className="signup-text">
        Don't have an account?{" "}
        <a onClick={() => navigate("/registration")}>Register Now</a>
      </p>
      <p className="copyright-para">
        &copy; {currentYear} Employee Management System. All Rights Reserved.
      </p>
    </form>
  );
};

export default Login;
