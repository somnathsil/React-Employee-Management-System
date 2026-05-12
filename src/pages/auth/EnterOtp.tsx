import { useRef, useState } from "react";
import {
  Navigate,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { otpSchema, type OtpFormData } from "../../validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { verifyOtp } from "../../services/auth.service";

const EnterOtp = () => {
  // 🔁 navigation helpers
  const navigate = useNavigate();
  const location = useLocation();

  // 🗓️ used only for footer display
  const currentYear = new Date().getFullYear();

  // 🔢 local state to control OTP UI inputs
  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);

  // 🔍 refs to control focus movement between OTP inputs
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  // 📧 read email from URL query (?email=...)
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email");

  // 🔐 ROUTE PROTECTION
  // User must come from Forgot Password page
  // Direct URL access is blocked
  if (!location.state?.fromForgotPassword) {
    return <Navigate to="/forgot-password" replace />;
  }

  // 🧾 react-hook-form setup with zod validation
  const {
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: ["", "", "", ""],
    },
  });

  // ✅ OTP SUBMISSION LOGIC
  const onSubmit = async (data: OtpFormData) => {
    try {
      // combine OTP array into string
      const enteredOtp = data.otp.join("");

      // 🔎 check OTP session exists
      const stored = localStorage.getItem("forgot_password_otp");
      if (!stored) {
        toast.error("OTP expired. Please try again.");
        return;
      }

      // 📦 parse stored OTP data
      const parsed = JSON.parse(stored) as {
        email: string;
        otp: string;
      };

      // 🔐 verify OTP (service handles validation & cleanup)
      await verifyOtp(parsed.email, enteredOtp);

      // ✅ allow reset-password page access
      localStorage.setItem("reset_password_allowed", "true");

      // 📧 store verified email for password reset
      localStorage.setItem("reset_password_email", parsed.email);

      toast.success("OTP verified successfully");

      // ➡️ navigate to reset-password
      navigate("/reset-password", {
        state: { fromOtp: true }, // protects route
        replace: true, // prevent going back to OTP page
      });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong",
      );
    }
  };

  // 🔢 HANDLE OTP INPUT CHANGE
  const handleChange = (value: string, index: number) => {
    // allow ONLY single digit numbers
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // sync OTP with react-hook-form validation
    setValue("otp", newOtp, { shouldValidate: true });

    // 👉 auto move to next input
    if (value && index < otp.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // ⌫ HANDLE BACKSPACE NAVIGATION
  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    // if current is empty & backspace pressed → go previous
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <form
      className="auth-form-area w-112.5 mx-auto"
      onSubmit={handleSubmit(onSubmit)}
    >
      {/* LOGO */}
      <figure className="auth-logo-block mb-1.5 w-26 mx-auto">
        <img className="w-full" src="./images/auth-logo.png" alt="logo" />
      </figure>

      {/* APP TITLE */}
      <p className="text-white text-xl font-medium text-center mb-9">
        Employee Management
      </p>

      <h1>Verification</h1>

      {/* EMAIL INFO */}
      <p className="email-content">
        A One Time Password has been sent to <strong>{email}</strong>
      </p>

      {/* OTP INPUTS */}
      <div className="auth-form-group mb-5!">
        <div className="auth-formcontrol-wrapper otp-inputs-block">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              value={digit}
              maxLength={1}
              className="auth-formcontrol otp-input"
              autoComplete="off"
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            />
          ))}
        </div>

        {/* VALIDATION ERROR */}
        {errors.otp && (
          <div className="auth-error-block">
            <p>OTP is required</p>
          </div>
        )}
      </div>

      {/* SUBMIT */}
      <button type="submit" className="auth-btn">
        Submit
      </button>

      {/* BACK TO LOGIN */}
      <p
        className="signup-text cursor-pointer hover:text-secondary!"
        onClick={() => navigate("/login")}
      >
        Back to login
      </p>

      {/* FOOTER */}
      <p className="copyright-para mt-24!">
        &copy; {currentYear} Employee Management System. All Rights Reserved.
      </p>
    </form>
  );
};

export default EnterOtp;
