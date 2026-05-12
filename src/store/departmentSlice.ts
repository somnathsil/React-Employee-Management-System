import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type {
  IDeleteDepartmentPayload,
  IDepartmentAddPayload,
  IDepartmentListPayload,
  IDepartmentUpdatePayload,
} from "../types/department.types";
import { startLoading, stopLoading } from "./loaderSlice";
import { apiService } from "../services/api";

/**
 * Async Thunk (API call)
 * This replaces your service usage inside components
 */
export const fetchDepartments = createAsyncThunk(
  "departments/fetchDepartments",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      dispatch(startLoading()); //  start
      // Add 1 seconds delay (simulate loading)
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const res =
        await apiService.get<IDepartmentListPayload[]>("/departments");
      return res.data;
    } catch (error: any) {
      // Better error handling (industry standard)
      return rejectWithValue(error?.response?.data || "Something went wrong");
    } finally {
      dispatch(stopLoading()); //  stop (always runs)
    }
  },
);

export const deleteDepartment = createAsyncThunk<
  string, // return type (we return id)
  IDeleteDepartmentPayload, // argument type
  { rejectValue: string } // error type
>("departments/deleteDepartment", async ({ id }, { rejectWithValue }) => {
  try {
    await apiService.delete(`/departments/${id}`);
    return id;
  } catch (error: any) {
    return rejectWithValue(error?.response?.data || "Delete failed");
  }
});

export const addDepartment = createAsyncThunk<
  IDepartmentListPayload,
  IDepartmentAddPayload,
  { rejectValue: string }
>(
  "departments/addDepartment",
  async (
    data: IDepartmentAddPayload,
    { rejectWithValue }: { rejectWithValue: (value: string) => any },
  ) => {
    try {
      const res = await apiService.post("/departments", data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Add failed");
    }
  },
);

export const updateDepartment = createAsyncThunk<
  IDepartmentListPayload,
  IDepartmentUpdatePayload,
  { rejectValue: string }
>(
  "departments/updateDepartment",
  async (
    payload: IDepartmentUpdatePayload,
    { rejectWithValue }: { rejectWithValue: (value: string) => any },
  ) => {
    try {
      const { id, ...data } = payload;
      const res = await apiService.put(`/departments/${id}`, data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Update failed");
    }
  },
);

/**
 * State structure
 */
interface DepartmentState {
  departments: IDepartmentListPayload[];
  loading: boolean;
  error: string | null;
}

/**
 * Initial state
 */
const initialState: DepartmentState = {
  departments: [],
  loading: false,
  error: null,
};

/**
 * Slice
 */
const departmentSlice = createSlice({
  name: "departments",
  initialState,

  // for sync actions (not needed now, keep empty)
  reducers: {},

  /**
   * Handle async states
   */
  extraReducers: (builder) => {
    builder
      // API call started Fetching List
      .addCase(fetchDepartments.pending, (state) => {
        state.loading = true;
        state.error = null; // reset error
      })
      .addCase(fetchDepartments.fulfilled, (state, action) => {
        state.loading = false;
        // state.employees = action.payload;
        state.departments = [...action.payload].reverse(); // latest on top
      })
      .addCase(fetchDepartments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string; // use actual error
      })

      // API call started Delete
      .addCase(deleteDepartment.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteDepartment.fulfilled, (state, action) => {
        state.loading = false;
        state.departments = state.departments.filter(
          (dep) => dep.id !== action.payload,
        );
      })
      .addCase(deleteDepartment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // API call started Department add
      .addCase(addDepartment.fulfilled, (state, action) => {
        state.departments.unshift(action.payload); // add at top
      })
      .addCase(addDepartment.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      .addCase(updateDepartment.fulfilled, (state, action) => {
        // const index = state.employees.findIndex(
        //   (emp) => emp.id === action.payload.id,
        // );

        // if (index !== -1) {
        //   state.employees[index] = action.payload; // update in same position
        // }
        state.departments = state.departments.map((emp) =>
          emp.id === action.payload.id ? action.payload : emp,
        );
      })
      .addCase(updateDepartment.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export default departmentSlice.reducer;
