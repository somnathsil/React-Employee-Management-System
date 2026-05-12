import { ChevronLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import type { AppDispatch, RootState } from "../../../store";
import { useDispatch, useSelector } from "react-redux";
import {
  SalarySchema,
  type SalaryFormData,
} from "../../../validations/salary.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  addSalary,
  fetchSalary,
  updateSalary,
} from "../../../store/salarySlice";
import { useEffect, useState } from "react";

const SalaryAddEdit = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  // Get ID from URL
  const { id } = useParams<{ id: string }>();
  const isEditMode = Boolean(id);

  // Get salary from store
  const { salary } = useSelector((state: RootState) => state.salary);
  const { loading: globalLoading } = useSelector(
    (state: RootState) => state.loader,
  );

  // Local loading (for edit click)
  const [pageLoading, setPageLoading] = useState(false);

  // Find salary
  const existingSalary = salary.find((item) => item.id === id);

  const isPageLoading =
    isEditMode && (pageLoading || globalLoading || !existingSalary);

  // Form setup
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SalaryFormData>({
    resolver: zodResolver(SalarySchema),
    defaultValues: {
      status: false,
    },
  });

  // Fetch salary on refresh (IMPORTANT FIX)
  useEffect(() => {
    if (isEditMode && !existingSalary) {
      dispatch(fetchSalary());
    }
  }, [dispatch, isEditMode, existingSalary]);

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
    if (isEditMode && existingSalary) {
      reset({
        employee_name: existingSalary.employee_name,
        employee_id: existingSalary.employee_id,
        role: existingSalary.role,
        pf: existingSalary.pf,
        salary: existingSalary.salary,
        status: existingSalary.status,
      });
    }
  }, [isEditMode, existingSalary, reset]);

  // Submit
  const onSubmit = async (data: SalaryFormData) => {
    try {
      if (isEditMode && id) {
        await dispatch(updateSalary({ id, ...data })).unwrap();
        toast.success("Employee updated successfully");
      } else {
        await dispatch(addSalary(data)).unwrap();
        toast.success("Employee added successfully");
      }
      navigate("/salary/list");
    } catch (err) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="pt-9 pb-7 px-7 mt-18.5 bg-white rounded-lg border border-[#e5e7eb] relative">
      {/* Header */}
      <header className="breadcrumb-header">
        <hgroup className="flex items-center gap-x-4">
          <a
            className="size-8 rounded bg-gray-100 hover:bg-black-100 flex items-center justify-center cursor-pointer transition duration-300 ease-in-out"
            onClick={() => navigate("/salary/list")}
          >
            <ChevronLeft size={19} className="text-white" />
          </a>
          <h1>Add Salary</h1>
        </hgroup>
      </header>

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
          <div
            className={`form-group ${errors.employee_name ? "invalid-field" : ""}`}
          >
            <label htmlFor="" className="form-label">
              Employee Name<sup>*</sup>
            </label>
            <input
              {...register("employee_name")}
              type="text"
              className="formcontrol"
              placeholder="Enter Your Employee Name"
            />
            {errors.employee_name && (
              <div className="error-message">
                <p>{errors.employee_name.message}</p>
              </div>
            )}
          </div>
          <div
            className={`form-group ${errors.employee_id ? "invalid-field" : ""}`}
          >
            <label htmlFor="" className="form-label">
              Employee ID<sup>*</sup>
            </label>
            <input
              {...register("employee_id")}
              type="text"
              className="formcontrol"
              placeholder="Enter Your Employee ID"
            />
            {errors.employee_id && (
              <div className="error-message">
                <p>{errors.employee_id.message}</p>
              </div>
            )}
          </div>
          <div className={`form-group ${errors.role ? "invalid-field" : ""}`}>
            <label htmlFor="" className="form-label">
              Role<sup>*</sup>
            </label>
            <select className="formcontrol-select" {...register("role")}>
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
          <div className={`form-group ${errors.pf ? "invalid-field" : ""}`}>
            <label htmlFor="" className="form-label">
              Provident Fund<sup>*</sup>
            </label>
            <select className="formcontrol-select" {...register("pf")}>
              <option value="">Select Provident Fund</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
            {errors.pf && (
              <div className="error-message">
                <p>{errors.pf.message}</p>
              </div>
            )}
          </div>
          <div className={`form-group ${errors.salary ? "invalid-field" : ""}`}>
            <label htmlFor="" className="form-label">
              Salary<sup>*</sup>
            </label>
            <input
              {...register("salary")}
              type="text"
              className="formcontrol"
              placeholder="Enter Your Salary"
            />
            {errors.salary && (
              <div className="error-message">
                <p>{errors.salary.message}</p>
              </div>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="" className="form-label">
              Status
            </label>
            <label className="custom-switch">
              <input type="checkbox" {...register("status")} />
              <span className="slider round"></span>
            </label>
          </div>
          <div className="form-button-block col-span-2">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate("/salary/list")}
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

export default SalaryAddEdit;
