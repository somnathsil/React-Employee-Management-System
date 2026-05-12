import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { startLoading, stopLoading } from "./loaderSlice";
import { apiService } from "../services/api";
import type {
  IDeleteSalaryPayload,
  ISalaryAddPayload,
  ISalaryListPayload,
  ISalaryUpdatePayload,
} from "../types/salary.types";

/**
 * Async Thunk (API call)
 * This replaces your service usage inside components
 */
export const fetchSalary = createAsyncThunk(
  "salary/fetchSalary",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      dispatch(startLoading()); //  start
      // Add 1 seconds delay (simulate loading)
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const res = await apiService.get<ISalaryListPayload[]>("/salary");
      return res.data;
    } catch (error: any) {
      // Better error handling (industry standard)
      return rejectWithValue(error?.response?.data || "Something went wrong");
    } finally {
      dispatch(stopLoading()); //  stop (always runs)
    }
  },
);

export const deleteSalary = createAsyncThunk<
  string, // return type (we return id)
  IDeleteSalaryPayload, // argument type
  { rejectValue: string } // error type
>("salary/deleteSalary", async ({ id }, { rejectWithValue }) => {
  try {
    await apiService.delete(`/salary/${id}`);
    return id;
  } catch (error: any) {
    return rejectWithValue(error?.response?.data || "Delete failed");
  }
});

export const addSalary = createAsyncThunk<
  ISalaryListPayload,
  ISalaryAddPayload,
  { rejectValue: string }
>(
  "salary/addSalary",
  async (
    data: ISalaryAddPayload,
    { rejectWithValue }: { rejectWithValue: (value: string) => any },
  ) => {
    try {
      const res = await apiService.post("/salary", data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Add failed");
    }
  },
);

export const updateSalary = createAsyncThunk<
  ISalaryListPayload,
  ISalaryUpdatePayload,
  { rejectValue: string }
>(
  "salary/updateSalary",
  async (
    payload: ISalaryUpdatePayload,
    { rejectWithValue }: { rejectWithValue: (value: string) => any },
  ) => {
    try {
      const { id, ...data } = payload;
      const res = await apiService.put(`/salary/${id}`, data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Update failed");
    }
  },
);

/**
 * State structure
 */
interface SalaryState {
  salary: ISalaryListPayload[];
  loading: boolean;
  error: string | null;
}

/**
 * Initial state
 */
const initialState: SalaryState = {
  salary: [],
  loading: false,
  error: null,
};

/**
 * Slice
 */
const salarySlice = createSlice({
  name: "salary",
  initialState,

  // for sync actions (not needed now, keep empty)
  reducers: {},

  /**
   * Handle async states
   */
  extraReducers: (builder) => {
    builder
      // API call started Fetching Salary List
      .addCase(fetchSalary.pending, (state) => {
        state.loading = true;
        state.error = null; // reset error
      })
      .addCase(fetchSalary.fulfilled, (state, action) => {
        state.loading = false;
        state.salary = action.payload.reverse(); // latest on top
      })
      .addCase(fetchSalary.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string; // use actual error
      })

      // API call started Delete Leave
      .addCase(deleteSalary.fulfilled, (state, action) => {
        state.salary = state.salary.filter(
          (item) => item.id !== action.payload,
        );
      })
      .addCase(deleteSalary.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // API call started Salary add
      .addCase(addSalary.fulfilled, (state, action) => {
        state.salary.unshift(action.payload); // add at top
      })
      .addCase(addSalary.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // API call started Salary update
      .addCase(updateSalary.fulfilled, (state, action) => {
        state.salary = state.salary.map((item) =>
          item.id === action.payload.id ? action.payload : item,
        );
      })
      .addCase(updateSalary.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export default salarySlice.reducer;
