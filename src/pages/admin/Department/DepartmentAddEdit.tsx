import { ChevronLeft } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import type { AppDispatch, RootState } from "../../../store";
import { useEffect, useState } from "react";
import {
  DepartmentSchema,
  type DepartmentFormData,
} from "../../../validations/department.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  addDepartment,
  fetchDepartments,
  updateDepartment,
} from "../../../store/departmentSlice";
import toast from "react-hot-toast";

const DepartmentAddEdit = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  // Get ID from URL
  const { id } = useParams<{ id: string }>();
  const isEditMode = Boolean(id);

  // Get department from store
  const { departments } = useSelector((state: RootState) => state.departments);
  const { loading: globalLoading } = useSelector(
    (state: RootState) => state.loader,
  );

  // Local loading (for edit click)
  const [pageLoading, setPageLoading] = useState(false);

  // Find employee
  const existingDepartment = departments.find((emp) => emp.id === id);

  const isPageLoading =
    isEditMode && (pageLoading || globalLoading || !existingDepartment);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<DepartmentFormData>({
    resolver: zodResolver(DepartmentSchema),
    defaultValues: {
      status: false,
    },
  });

  // Fetch employees on refresh (IMPORTANT FIX)
  useEffect(() => {
    if (isEditMode && !existingDepartment) {
      dispatch(fetchDepartments());
    }
  }, [dispatch, isEditMode, existingDepartment]);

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
    if (isEditMode && existingDepartment) {
      reset({
        department_name: existingDepartment.department_name,
        status: existingDepartment.status,
      });
    }
  }, [isEditMode, existingDepartment, reset]);

  // Submit
  const onSubmit = async (data: DepartmentFormData) => {
    try {
      if (isEditMode && id) {
        await dispatch(updateDepartment({ id, ...data })).unwrap();
        toast.success("Department updated successfully");
      } else {
        await dispatch(addDepartment(data)).unwrap();
        toast.success("Department added successfully");
      }
      navigate("/department/list");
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
            onClick={() => navigate("/department/list")}
          >
            <ChevronLeft size={19} className="text-white" />
          </a>
          <h1>Add Department</h1>
        </hgroup>
      </header>

      {/* Loader inside form */}
      {isPageLoading && (
        <div className="col-span-2 grid grid-cols-2 gap-x-7">
          {[...Array(2)].map((_, index) => (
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
            className={`form-group ${errors.department_name ? "invalid-field" : ""}`}
          >
            <label htmlFor="name" className="form-label">
              Department Name<sup>*</sup>
            </label>
            <input
              {...register("department_name")}
              type="text"
              className="formcontrol"
              placeholder="Enter Your Department Name"
            />
            {errors.department_name && (
              <div className="error-message">
                <p>{errors.department_name.message}</p>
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
              onClick={() => navigate("/department/list")}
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

export default DepartmentAddEdit;
