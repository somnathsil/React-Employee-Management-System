import { ChevronLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import type { AppDispatch, RootState } from "../../../store";
import {
  LeaveSchema,
  type LeaveFormData,
} from "../../../validations/leave.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { fetchLeaves, updateLeave } from "../../../store/leaveSlice";

const LeaveManagementEdit = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const prevType = useRef<string | undefined>(undefined);
  const formatDate = (d?: string) => (d ? d.split("T")[0] : "");

  // Get ID from URL
  const { id } = useParams<{ id: string }>();

  // Get user from store
  const { leaves } = useSelector((state: RootState) => state.leaves);

  const { loading: globalLoading } = useSelector(
    (state: RootState) => state.loader,
  );

  // Local loading (for edit click)
  const [pageLoading, setPageLoading] = useState(true);

  // Find leave
  const existingLeave = leaves.find((item) => String(item.id) === String(id));

  const isPageLoading = pageLoading || globalLoading || !existingLeave;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<LeaveFormData>({
    resolver: zodResolver(LeaveSchema),
    defaultValues: {
      status: "",
    },
  });

  // Fetch leaves on refresh (IMPORTANT FIX)
  useEffect(() => {
    if (!leaves.length) {
      dispatch(fetchLeaves());
    }
  }, [dispatch, leaves.length]);

  // Show loader on edit click
  useEffect(() => {
    if (existingLeave) {
      const timer = setTimeout(() => {
        setPageLoading(false);
      }, 1000); // smooth UX

      return () => clearTimeout(timer);
    }
  }, [existingLeave]);

  const leaveType = watch("leave_type");
  const isRangeType = leaveType === "sick" || leaveType === "privilege";
  const today = new Date().toISOString().split("T")[0];

  const selectedStatus = watch("status"); // get current value

  useEffect(() => {
    // skip first render (IMPORTANT)
    if (!prevType.current) {
      prevType.current = leaveType;
      return;
    }

    // only run when user actually changes leave type
    if (leaveType !== prevType.current) {
      if (leaveType === "sick" || leaveType === "privilege") {
        setValue("date", "");
      } else {
        setValue("start_date", "");
        setValue("end_date", "");
      }
    }

    prevType.current = leaveType;
  }, [leaveType, setValue]);

  useEffect(() => {
    if (existingLeave) {
      reset({
        // ...existingLeave,
        // date: formatDate(existingLeave.date),
        // start_date: formatDate(existingLeave.start_date),
        // end_date: formatDate(existingLeave.end_date),
        employee_name: existingLeave.employee_name || "",
        leave_type: existingLeave.leave_type || "",
        date: formatDate(existingLeave.date),
        start_date: formatDate(existingLeave.start_date),
        end_date: formatDate(existingLeave.end_date),
        reason: existingLeave.reason || "",
        status: existingLeave.status || "",
      });
    }
  }, [existingLeave, reset]);

  // Submit
  const onSubmit = async (data: LeaveFormData) => {
    try {
      const isRangeType =
        data.leave_type === "sick" || data.leave_type === "privilege";

      let payload: any = {
        employee_name: data.employee_name,
        leave_type: data.leave_type,
        reason: data.reason,
        status: data.status,
      };

      if (isRangeType) {
        payload.start_date = data.start_date;
        payload.end_date = data.end_date;
      } else {
        payload.date = data.date;
      }

      await dispatch(updateLeave({ id, ...payload })).unwrap();

      toast.success("Leave updated successfully");
      navigate("/leave/list");
    } catch (err: any) {
      toast.error(err || "Something went wrong");
    }
  };

  const statusOptions = [
    {
      value: "2",
      label: "Pending",
      active: "bg-yellow-100 text-yellow-700 border-yellow-300",
    },
    {
      value: "1",
      label: "Approved",
      active: "bg-green-100 text-green-700 border-green-300",
    },
    {
      value: "0",
      label: "Rejected",
      active: "bg-red-100 text-red-700 border-red-300",
    },
  ];
  const leaveTypes = [
    { value: "sick", label: "Sick" },
    { value: "casual", label: "Casual" },
    { value: "privilege", label: "Privilege" },
  ];

  return (
    <div className="pt-9 pb-7 px-7 mt-18.5 bg-white rounded-lg border border-[#e5e7eb] relative">
      {/* Header */}
      <header className="breadcrumb-header">
        <hgroup className="flex items-center gap-x-4">
          <button
            className="size-8 rounded bg-gray-100 hover:bg-black-100 flex items-center justify-center cursor-pointer transition duration-300 ease-in-out"
            onClick={() => navigate("/leave/list")}
          >
            <ChevronLeft size={19} className="text-white" />
          </button>
          <h1>Edit Leave</h1>
        </hgroup>
      </header>
      {/* Loader inside form */}
      {isPageLoading && (
        <div className="col-span-2 grid grid-cols-2 gap-x-7">
          {[...Array(5)].map((_, index) => (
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
            className={`form-group ${errors.employee_name ? "invalid-field" : ""}`}
          >
            <label className="form-label">
              Employee Name<sup>*</sup>
            </label>
            <input
              type="text"
              className="formcontrol"
              placeholder="Enter Employee Name"
              {...register("employee_name")}
            />
            {errors.employee_name && (
              <div className="error-message">
                <p>{errors.employee_name.message}</p>
              </div>
            )}
          </div>
          <div
            className={`form-group ${errors.leave_type ? "invalid-field" : ""}`}
          >
            <label className="form-label">
              Leave Type<sup>*</sup>
            </label>
            <select {...register("leave_type")} className="formcontrol-select">
              <option value="">Select Leave Type</option>
              {leaveTypes.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            {errors.leave_type && (
              <div className="error-message">
                <p>{errors.leave_type.message}</p>
              </div>
            )}
          </div>
          <div className="form-group">
            <label className="form-label">
              {isRangeType ? "Leave Duration" : "Date"}
              <sup>*</sup>
            </label>

            {isRangeType ? (
              <div className="grid grid-cols-2 gap-4">
                {/* Start Date */}
                <div
                  className={`${errors.start_date ? "invalid-field relative" : ""}`}
                >
                  <input
                    type="date"
                    min={today}
                    className="formcontrol"
                    {...register("start_date")}
                  />
                  {errors.start_date && (
                    <div className="error-message !-bottom-7">
                      <p>{errors.start_date.message}</p>
                    </div>
                  )}
                </div>

                {/* End Date */}
                <div
                  className={`${errors.end_date ? "invalid-field relative" : ""}`}
                >
                  <input
                    type="date"
                    min={today}
                    className="formcontrol"
                    {...register("end_date")}
                  />
                  {errors.end_date && (
                    <div className="error-message !-bottom-7">
                      <p>{errors.end_date.message}</p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className={`${errors.date ? "invalid-field relative" : ""}`}>
                <input
                  type="date"
                  min={today}
                  className="formcontrol"
                  {...register("date")}
                />
                {errors.date && (
                  <div className="error-message !-bottom-7">
                    <p>{errors.date.message}</p>
                  </div>
                )}
              </div>
            )}
          </div>
          <div
            className={`form-group flex flex-col gap-2 ${errors.status ? "invalid-field" : ""}`}
          >
            <label className="form-label">
              Status<sup>*</sup>
            </label>
            <div className="flex gap-3">
              {statusOptions.map((opt) => (
                <label key={opt.value} className="cursor-pointer">
                  <input
                    type="radio"
                    value={opt.value}
                    {...register("status", {
                      required: "Status is required",
                    })}
                    className="hidden"
                  />
                  <span
                    className={`px-4 py-1.5 rounded-full text-sm font-medium border transition
                  ${
                    selectedStatus === opt.value
                      ? opt.active
                      : "text-gray-500 border-gray-300"
                  }`}
                  >
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>
            {errors.status && (
              <div className="error-message !left-0 !right-auto">
                <p>{errors.status.message}</p>
              </div>
            )}
          </div>
          <div
            className={`form-group col-span-2 ${errors.reason ? "invalid-field" : ""}`}
          >
            <label className="form-label">
              Reason<sup>*</sup>
            </label>
            <textarea
              className="formcontrol-textarea"
              placeholder="Enter Reason"
              {...register("reason")}
            ></textarea>
            {errors.reason && (
              <div className="error-message">
                <p>{errors.reason.message}</p>
              </div>
            )}
          </div>
          <div className="form-button-block col-span-2">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate("/leave/list")}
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

export default LeaveManagementEdit;
