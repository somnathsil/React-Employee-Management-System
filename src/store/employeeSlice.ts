import { apiService } from "../services/api";
import type {
  IDeleteEmployeePayload,
  IEmployeeAddEditPayload,
  IEmployeeListPayload,
  IEmployeeUpdatePayload,
} from "../types/employee.types";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { startLoading, stopLoading } from "./loaderSlice";

/**
 * Async Thunk (API call)
 * This replaces your service usage inside components
 */
export const fetchEmployees = createAsyncThunk(
  "employees/fetchEmployees",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      dispatch(startLoading()); //  start
      // Add 1 seconds delay (simulate loading)
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const res = await apiService.get<IEmployeeListPayload[]>("/employees");
      return res.data;
    } catch (error: any) {
      // Better error handling (industry standard)
      return rejectWithValue(error?.response?.data || "Something went wrong");
    } finally {
      dispatch(stopLoading()); //  stop (always runs)
    }
  },
);

export const deleteEmployee = createAsyncThunk<
  string, // return type (we return id)
  IDeleteEmployeePayload, // argument type
  { rejectValue: string } // error type
>("employees/deleteEmployee", async ({ id }, { rejectWithValue }) => {
  try {
    await apiService.delete(`/employees/${id}`);
    return id;
  } catch (error: any) {
    return rejectWithValue(error?.response?.data || "Delete failed");
  }
});

export const addEmployee = createAsyncThunk<
  IEmployeeListPayload,
  IEmployeeAddEditPayload,
  { rejectValue: string }
>(
  "employees/addEmployee",
  async (
    data: IEmployeeAddEditPayload,
    { rejectWithValue }: { rejectWithValue: (value: string) => any },
  ) => {
    try {
      const res = await apiService.post("/employees", data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Add failed");
    }
  },
);

export const updateEmployee = createAsyncThunk<
  IEmployeeListPayload,
  IEmployeeUpdatePayload,
  { rejectValue: string }
>(
  "employees/updateEmployee",
  async (
    payload: IEmployeeUpdatePayload,
    { rejectWithValue }: { rejectWithValue: (value: string) => any },
  ) => {
    try {
      const { id, ...data } = payload;

      const res = await apiService.put(`/employees/${id}`, data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Update failed");
    }
  },
);

/**
 * State structure
 */
interface EmployeeState {
  employees: IEmployeeListPayload[];
  loading: boolean;
  error: string | null;
}

/**
 * Initial state
 */
const initialState: EmployeeState = {
  employees: [],
  loading: false,
  error: null,
};

/**
 * Slice
 */
const employeeSlice = createSlice({
  name: "employees",
  initialState,

  // for sync actions (not needed now, keep empty)
  reducers: {},

  /**
   * Handle async states
   */
  extraReducers: (builder) => {
    builder
      // API call started Fetching Employee List
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null; // reset error
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        // state.employees = action.payload;
        state.employees = action.payload.reverse(); // latest on top
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string; // use actual error
      })

      // API call started Delete Employee
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.employees = state.employees.filter(
          (emp) => emp.id !== action.payload,
        );
      })
      .addCase(deleteEmployee.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // API call started Employee add edit
      .addCase(addEmployee.fulfilled, (state, action) => {
        state.employees.unshift(action.payload); // add at top
      })
      .addCase(addEmployee.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      .addCase(updateEmployee.fulfilled, (state, action) => {
        // const index = state.employees.findIndex(
        //   (emp) => emp.id === action.payload.id,
        // );

        // if (index !== -1) {
        //   state.employees[index] = action.payload; // update in same position
        // }
        state.employees = state.employees.map((emp) =>
          emp.id === action.payload.id ? action.payload : emp,
        );
      })
      .addCase(updateEmployee.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export default employeeSlice.reducer;
