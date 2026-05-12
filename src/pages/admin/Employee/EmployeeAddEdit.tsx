import { ChevronLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  EmployeeSchema,
  type EmployeeFormData,
} from "../../../validations/employee.schema";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../../store";
import {
  addEmployee,
  fetchEmployees,
  updateEmployee,
} from "../../../store/employeeSlice";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const EmployeeAddEdit = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  // Get ID from URL
  const { id } = useParams<{ id: string }>();
  const isEditMode = Boolean(id);

  // Get employees from store
  const { employees } = useSelector((state: RootState) => state.employees);
  const { loading: globalLoading } = useSelector(
    (state: RootState) => state.loader,
  );

  // Local loading (for edit click)
  const [pageLoading, setPageLoading] = useState(false);

  // Find employee
  const existingEmployee = employees.find((emp) => emp.id === id);

  const isPageLoading =
    isEditMode && (pageLoading || globalLoading || !existingEmployee);

  // Form setup
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<EmployeeFormData>({
    resolver: zodResolver(EmployeeSchema),
    defaultValues: {
      status: false,
    },
  });

  // Fetch employees on refresh (IMPORTANT FIX)
  useEffect(() => {
    if (isEditMode && !existingEmployee) {
      dispatch(fetchEmployees());
    }
  }, [dispatch, isEditMode, existingEmployee]);

  // Show loader on edit click
  useEffect(() => {
    if (isEditMode) {
      setPageLoading(true);
      const timer = setTimeout(() => {
        setPageLoading(false);
      }, 1000); // smooth UX

      return () => clearTimeout(timer);
    }
  }, [isEditMode]);

  // Prefill form when data is available
  useEffect(() => {
    if (isEditMode && existingEmployee) {
      reset({
        name: existingEmployee.name,
        email: existingEmployee.email,
        phone: existingEmployee.phone,
        role: existingEmployee.role,
        joiningDate: existingEmployee.joiningDate,
        status: existingEmployee.status,
      });
    }
  }, [isEditMode, existingEmployee, reset]);

  // Submit
  const onSubmit = async (data: EmployeeFormData) => {
    try {
      if (isEditMode && id) {
        await dispatch(updateEmployee({ id, ...data })).unwrap();
        toast.success("Employee updated successfully");
      } else {
        await dispatch(addEmployee(data)).unwrap();
        toast.success("Employee added successfully");
      }
      navigate("/employee/list");
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="pt-9 pb-7 px-7 mt-18.5 bg-white rounded-lg border border-[#e5e7eb] relative">
      {/* Header */}
      <header className="breadcrumb-header">
        <hgroup className="flex items-center gap-x-4">
          <button
            className="size-8 rounded bg-gray-100 hover:bg-black-100 flex items-center justify-center cursor-pointer transition duration-300 ease-in-out"
            onClick={() => navigate("/employee/list")}
          >
            <ChevronLeft size={19} className="text-white" />
          </button>

          {/* Dynamic Title */}
          <h1>{isEditMode ? "Edit" : "Add"} Employee</h1>
        </hgroup>
      </header>

      {/* Loader inside form */}
      {isPageLoading && (
        <div className="col-span-2 grid grid-cols-2 gap-x-7">
          {[...Array(6)].map((_, index) => (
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
          {/* Name */}
          <div className={`form-group ${errors.name ? "invalid-field" : ""}`}>
            <label htmlFor="name" className="form-label">
              Name<sup>*</sup>
            </label>
            <input
              {...register("name")}
              className="formcontrol"
              placeholder="Enter Your Name"
            />
            {errors.name && (
              <div className="error-message">
                <p>{errors.name.message}</p>
              </div>
            )}
          </div>
          {/* Email */}
          <div className={`form-group ${errors.email ? "invalid-field" : ""}`}>
            <label htmlFor="email" className="form-label">
              Email<sup>*</sup>
            </label>
            <input
              {...register("email")}
              className="formcontrol"
              placeholder="Enter Your Email"
            />
            {errors.email && (
              <div className="error-message">
                {" "}
                <p>{errors.email.message}</p>
              </div>
            )}
          </div>
          {/* Phone */}
          <div className={`form-group ${errors.phone ? "invalid-field" : ""}`}>
            <label htmlFor="phone" className="form-label">
              Phone<sup>*</sup>
            </label>
            <input
              {...register("phone")}
              className="formcontrol"
              placeholder="Enter Your Phone Number"
              onInput={(e: any) => {
                e.target.value = e.target.value.replace(/[^0-9]/g, "");
              }}
            />
            {errors.phone && (
              <div className="error-message">
                <p>{errors.phone.message}</p>
              </div>
            )}
          </div>
          {/* Role */}
          <div className={`form-group ${errors.role ? "invalid-field" : ""}`}>
            <label htmlFor="role" className="form-label">
              Role<sup>*</sup>
            </label>
            <select {...register("role")} className="formcontrol-select">
              <option value="">Select Role</option>
              <option value="HR">HR</option>
              <option value="SEO">SEO</option>
              <option value="Digital Marketing">Digital Marketing</option>
              <option value="Graphic Designer">Graphic Designer</option>
              <option value="Angular Developer">Angular Developer</option>
              <option value="React Developer">React Developer</option>
              <option value="UI Developer">UI Developer</option>
              <option value="Wordpress Developer">Wordpress Developer</option>
              <option value="Frontend Developer">Frontend Developer</option>
              <option value="Backend Developer">Backend Developer</option>
            </select>
            {errors.role && (
              <div className="error-message">
                <p>{errors.role.message}</p>
              </div>
            )}
          </div>
          {/* Date */}
          <div
            className={`form-group ${errors.joiningDate ? "invalid-field" : ""}`}
          >
            <label htmlFor="joiningDate" className="form-label">
              Joining Date<sup>*</sup>
            </label>
            <input
              type="date"
              {...register("joiningDate")}
              className="formcontrol"
            />
            {errors.joiningDate && (
              <div className="error-message">
                <p>{errors.joiningDate.message}</p>
              </div>
            )}
          </div>
          {/* Status */}
          <div className="form-group">
            <label htmlFor="status" className="form-label">
              Status
            </label>
            <label className="custom-switch">
              <input type="checkbox" {...register("status")} />
              <span className="slider round"></span>
            </label>
          </div>

          <div className="col-span-2 flex gap-3 mt-4">
            <button
              type="button"
              onClick={() => navigate("/employee/list")}
              className="btn-secondary"
            >
              Cancel
            </button>

            <button type="submit" className="btn-primary">
              {isEditMode ? "Update" : "Save"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default EmployeeAddEdit;
