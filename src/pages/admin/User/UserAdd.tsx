import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { AppDispatch } from "../../../store";
import { useDispatch } from "react-redux";
import { UserSchema, type UserFormData } from "../../../validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { addUser } from "../../../store/userSlice";
import toast from "react-hot-toast";

const UserAdd = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormData>({
    resolver: zodResolver(UserSchema),
    defaultValues: {
      status: false,
    },
  });

  // Submit
  const onSubmit = async (data: UserFormData) => {
    try {
      await dispatch(addUser(data)).unwrap();
      toast.success("User added successfully");
      navigate("/user/list");
    } catch (err: any) {
      toast.error(err || "Something went wrong");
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
          <h1>Add User</h1>
        </hgroup>
      </header>
      <form
        className="form-area grid grid-cols-2 gap-x-7"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className={`form-group ${errors.username ? "invalid-field" : ""}`}>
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
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserAdd;
