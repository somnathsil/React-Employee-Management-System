import { ChevronLeft } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import type { AppDispatch, RootState } from "../../../store";
import { useEffect, useState } from "react";
import { UserSchema, type UserFormData } from "../../../validations";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { fetchUsers, updateUser } from "../../../store/userSlice";
import toast from "react-hot-toast";

const UserEdit = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  // Get ID from URL
  const { id } = useParams<{ id: string }>();

  // Get user from store
  const { users } = useSelector((state: RootState) => state.users);

  const { loading: globalLoading } = useSelector(
    (state: RootState) => state.loader,
  );

  // Local loading (for edit click)
  const [pageLoading, setPageLoading] = useState(true);

  // Find user
  const existingUser = users.find((user) => user.id === id);

  const isPageLoading = pageLoading || globalLoading || !existingUser;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<UserFormData>({
    resolver: zodResolver(UserSchema),
    defaultValues: {
      status: false,
    },
  });

  // Fetch users on refresh (IMPORTANT FIX)
  useEffect(() => {
    if (!users.length) {
      dispatch(fetchUsers());
    }
  }, [dispatch, users.length]);

  // Show loader on edit click
  useEffect(() => {
    if (existingUser) {
      const timer = setTimeout(() => {
        setPageLoading(false);
      }, 1000); // smooth UX

      return () => clearTimeout(timer);
    }
  }, [existingUser]);

  // Prefill form when data is available
  useEffect(() => {
    if (existingUser) {
      reset({
        username: existingUser.username,
        email: existingUser.email,
        // status: existingUser.status,
      });
    }
  }, [existingUser, reset]);

  // Submit
  const onSubmit = async (data: UserFormData) => {
    if (!id) {
      toast.error("Invalid user ID");
      navigate("/user/list");
      return;
    }
    try {
      await dispatch(updateUser({ id, ...data })).unwrap();
      toast.success("User updated successfully");
      navigate("/user/list");
    } catch (err: any) {
      toast.error(err?.message || "Something went wrong");
    }
  };

  return (
    <div className="pt-9 pb-7 px-7 mt-18.5 bg-white rounded-lg border border-[#e5e7eb] relative">
      {/* Header */}
      <header className="breadcrumb-header">
        <hgroup className="flex items-center gap-x-4">
          <button
            className="size-8 rounded bg-gray-100 hover:bg-black-100 flex items-center justify-center cursor-pointer transition duration-300 ease-in-out"
            onClick={() => navigate("/user/list")}
          >
            <ChevronLeft size={19} className="text-white" />
          </button>
          <h1>Edit User</h1>
        </hgroup>
      </header>
      {/* Loader inside form */}
      {isPageLoading && (
        <div className="col-span-2 grid grid-cols-2 gap-x-7">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="form-group">
              {/* Label skeleton */}
              <div className="h-4 w-24 bg-gray-200 rounded mb-3 animate-pulse"></div>
              {/* Input skeleton */}
              <div className="h-13.5 w-full bg-gray-200 rounded animate-pulse"></div>
            </div>
          ))}
        </div>
      )}

      {/* Show form only when NOT loading */}
      {!isPageLoading && (
        <form
          className="form-area grid grid-cols-2 gap-x-7"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div
            className={`form-group ${errors.username ? "invalid-field" : ""}`}
          >
            <label className="form-label">
              Username<sup>*</sup>
            </label>
            <input
              type="text"
              className="formcontrol"
              placeholder="Enter Username"
              {...register("username")}
            />
            {errors.username && (
              <div className="error-message">
                <p>{errors.username.message}</p>
              </div>
            )}
          </div>
          <div className={`form-group ${errors.email ? "invalid-field" : ""}`}>
            <label className="form-label">
              Email<sup>*</sup>
            </label>
            <input
              type="email"
              className="formcontrol"
              placeholder="Enter Email"
              {...register("email")}
            />
            {errors.email && (
              <div className="error-message">
                <p>{errors.email.message}</p>
              </div>
            )}
          </div>
          {/* <div className="form-group">
            <label className="form-label">Status</label>
            <label className="custom-switch">
              <input type="checkbox" {...register("status")} />
              <span className="slider round"></span>
            </label>
          </div> */}
          <div className="form-button-block col-span-2">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate("/user/list")}
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Update
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default UserEdit;
