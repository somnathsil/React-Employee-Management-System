import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import type { AppDispatch } from "../../store";
import {
  ChangePasswordSchema,
  type ChangePasswordFormData,
} from "../../validations";
import { changePassword } from "../../store/changePasswordSlice";

const ChangePassword = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  // 👁 password visibility state
  const [visiblePassword, setVisiblePassword] = useState<
    null | "current" | "new" | "confirm"
  >(null);

  // form setup
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(ChangePasswordSchema),
  });

  // submit handler
  const onSubmit = async (data: ChangePasswordFormData) => {
    try {
      const message = await dispatch(changePassword(data)).unwrap();
      toast.success(message);
      reset();
    } catch (err) {
      toast.error(err as string);
    }
  };

  return (
    <div className="pt-9 pb-7 px-7 mt-18.5 bg-white rounded-lg border border-[#e5e7eb] relative">
      {/* Header */}
      <header className="breadcrumb-header">
        <hgroup className="flex items-center gap-x-4">
          <h1>Change Password</h1>
        </hgroup>
      </header>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="form-area grid grid-cols-2 gap-x-7"
      >
        {/* Current Password */}
        <div
          className={`form-group ${errors.oldPassword ? "invalid-field" : ""}`}
        >
          <label className="form-label">
            Current Password<sup>*</sup>
          </label>
          <input
            {...register("oldPassword")}
            type={visiblePassword === "current" ? "text" : "password"}
            className="formcontrol pr-20!"
            placeholder="Enter current password"
            autoComplete="off"
          />
          <button
            type="button"
            onClick={() =>
              setVisiblePassword((prev) =>
                prev === "current" ? null : "current",
              )
            }
            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {visiblePassword === "current" ? <EyeOff /> : <Eye />}
          </button>
          {errors.oldPassword && (
            <div className="error-message">
              <p>{errors.oldPassword.message}</p>
            </div>
          )}
        </div>

        {/* New Password */}
        <div
          className={`form-group relative ${errors.newPassword ? "invalid-field" : ""}`}
        >
          <label className="form-label">
            New Password<sup>*</sup>
          </label>
          <input
            {...register("newPassword")}
            type={visiblePassword === "new" ? "text" : "password"}
            className="formcontrol pr-20!"
            placeholder="Enter new password"
            autoComplete="off"
          />
          <button
            type="button"
            onClick={() =>
              setVisiblePassword((prev) => (prev === "new" ? null : "new"))
            }
            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {visiblePassword === "new" ? <EyeOff /> : <Eye />}
          </button>
          {errors.newPassword && (
            <div className="error-message">
              <p>{errors.newPassword.message}</p>
            </div>
          )}
        </div>

        {/* Confirm Password */}
        <div
          className={`form-group relative ${errors.confirmPassword ? "invalid-field" : ""}`}
        >
          <label className="form-label">
            Confirm Password<sup>*</sup>
          </label>
          <input
            {...register("confirmPassword")}
            type={visiblePassword === "confirm" ? "text" : "password"}
            className="formcontrol pr-20!"
            placeholder="Enter confirm password"
            autoComplete="off"
          />
          <button
            type="button"
            onClick={() =>
              setVisiblePassword((prev) =>
                prev === "confirm" ? null : "confirm",
              )
            }
            className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {visiblePassword === "confirm" ? <EyeOff /> : <Eye />}
          </button>
          {errors.confirmPassword && (
            <div className="error-message">
              <p>{errors.confirmPassword.message}</p>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="form-button-block col-span-2 flex gap-4">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate(-1)}
          >
            Cancel
          </button>

          <button type="submit" className="btn-primary">
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChangePassword;
