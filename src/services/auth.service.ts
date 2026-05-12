import { apiService } from "./api";
import type { RegisterFormData } from "../validations";
import type { AuthUser } from "../types/auth.types";
import type { AxiosResponse } from "axios";
import { generateOtp } from "../utils/otp";

// Register API
export const registerUser = async (
  payload: RegisterFormData,
): Promise<AuthUser> => {
  const { username, email, password } = payload;

  // 1. Check if email already exists
  const existingUser = await apiService.get<AuthUser[]>(
    `/users?email=${email}`,
  );

  if (existingUser.data.length > 0) {
    throw new Error("Email already exists");
  }

  // 2. Create user
  const response = await apiService.post<AuthUser>("/users", {
    username,
    email,
    password,
  });

  return response.data;
};

// Login API
export const loginUser = async (data: {
  email: string;
  password: string;
}): Promise<AuthUser> => {
  const response: AxiosResponse<AuthUser[]> = await apiService.get("/users", {
    params: {
      email: data.email,
      password: data.password,
    },
  });

  if (response.data.length === 0) {
    throw new Error("Invalid credentials");
  }

  return response.data[0];
};

// Forgot Password API
export const forgotPassword = async (email: string): Promise<void> => {
  // check user exists
  const response = await apiService.get<AuthUser[]>("/users", {
    params: { email },
  });

  if (response.data.length === 0) {
    throw new Error("User not found");
  }

  // generate 4-digit OTP
  const otp = generateOtp();

  // store OTP in localStorage
  localStorage.setItem(
    "forgot_password_otp",
    JSON.stringify({
      email,
      otp,
    }),
  );
};

export const verifyOtp = async (
  email: string,
  enteredOtp: string,
): Promise<void> => {
  const stored = localStorage.getItem("forgot_password_otp");

  if (!stored) {
    throw new Error("OTP expired. Please try again.");
  }

  const { email: savedEmail, otp: savedOtp } = JSON.parse(stored) as {
    email: string;
    otp: string;
  };

  if (email !== savedEmail) {
    throw new Error("Invalid OTP request");
  }

  if (enteredOtp !== savedOtp) {
    throw new Error("Incorrect OTP");
  }

  // OTP verified – clean up
  localStorage.removeItem("forgot_password_otp");
};

// Reset Password API
export const resetPassword = async (newPassword: string): Promise<void> => {
  // Check permission
  const allowed = localStorage.getItem("reset_password_allowed");
  const email = localStorage.getItem("reset_password_email");

  if (!allowed || !email) {
    throw new Error("Unauthorized password reset");
  }

  // Find user
  const response = await apiService.get<AuthUser[]>("/users", {
    params: { email },
  });

  if (response.data.length === 0) {
    throw new Error("User not found");
  }

  const user = response.data[0];

  // Update password
  await apiService.patch(`/users/${user.id}`, {
    password: newPassword,
  });

  // Cleanup (VERY IMPORTANT)
  localStorage.removeItem("reset_password_allowed");
  localStorage.removeItem("reset_password_email");
};
