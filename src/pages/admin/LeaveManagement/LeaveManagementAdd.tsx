import { ChevronLeft } from "lucide-react";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { AppDispatch } from "../../../store";
import {
  LeaveSchema,
  type LeaveFormData,
} from "../../../validations/leave.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { addLeave } from "../../../store/leaveSlice";

const LeaveManagementAdd = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<LeaveFormData>({
    resolver: zodResolver(LeaveSchema),
    defaultValues: {
      status: "",
    },
  });

  const { setValue } = useForm(); // you already have useForm, just destructure setValue
  const leaveType = watch("leave_type");
  const isRangeType = leaveType === "sick" || leaveType === "privilege";
  const today = new Date().toISOString().split("T")[0];

  const selectedStatus = watch("status"); // get current value

  useEffect(() => {
    if (isRangeType) {
      setValue("date", ""); // clear single date
    } else {
      setValue("start_date", "");
      setValue("end_date", "");
    }
  }, [isRangeType, setValue]);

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

      await dispatch(addLeave(payload)).unwrap();

      toast.success("Leave added successfully");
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
          <h1>Add Leave</h1>
        </hgroup>
      </header>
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
        {/* <div className={`form-group ${errors.date ? "invalid-field" : ""}`}>
          <label className="form-label">
            Date<sup>*</sup>
          </label>
          {isRangeType ? (
            <>
              <input
                type="date"
                className="formcontrol"
                min={today}
                {...register("start_date")}
              />
              <input
                type="date"
                className="formcontrol"
                min={today}
                {...register("end_date")}
              />
            </>
          ) : (
            <input
              type="date"
              className="formcontrol"
              min={today}
              {...register("date")}
            />
          )}
          {errors.date && (
            <div className="error-message">
              <p>{errors.date.message}</p>
            </div>
          )}
        </div> */}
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
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default LeaveManagementAdd;
