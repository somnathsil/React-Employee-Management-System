import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { startLoading, stopLoading } from "./loaderSlice";
import { apiService } from "../services/api";
import type {
  IDeleteLeavePayload,
  ILeaveAddPayload,
  ILeaveListPayload,
  ILeaveUpdatePayload,
} from "../types/leave.types";

/**
 * Async Thunk (API call)
 * This replaces your service usage inside components
 */
export const fetchLeaves = createAsyncThunk(
  "leaves/fetchLeave",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      dispatch(startLoading()); //  start
      // Add 1 seconds delay (simulate loading)
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const res = await apiService.get<ILeaveListPayload[]>("/leaves");
      return res.data;
    } catch (error: any) {
      // Better error handling (industry standard)
      return rejectWithValue(error?.response?.data || "Something went wrong");
    } finally {
      dispatch(stopLoading()); //  stop (always runs)
    }
  },
);

export const deleteLeave = createAsyncThunk<
  string, // return type (we return id)
  IDeleteLeavePayload, // argument type
  { rejectValue: string } // error type
>("leaves/deleteLeave", async ({ id }, { rejectWithValue }) => {
  try {
    await apiService.delete(`/leaves/${id}`);
    return id;
  } catch (error: any) {
    return rejectWithValue(error?.response?.data || "Delete failed");
  }
});

export const addLeave = createAsyncThunk<
  ILeaveListPayload,
  ILeaveAddPayload,
  { rejectValue: string }
>(
  "leaves/addLeave",
  async (
    data: ILeaveAddPayload,
    { rejectWithValue }: { rejectWithValue: (value: string) => any },
  ) => {
    try {
      const res = await apiService.post("/leaves", data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Add failed");
    }
  },
);

export const updateLeave = createAsyncThunk<
  ILeaveListPayload,
  ILeaveUpdatePayload,
  { rejectValue: string }
>(
  "leaves/updateLeave",
  async (
    payload: ILeaveUpdatePayload,
    { rejectWithValue }: { rejectWithValue: (value: string) => any },
  ) => {
    try {
      const { id, ...data } = payload;
      const res = await apiService.put(`/leaves/${id}`, data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Update failed");
    }
  },
);

/**
 * State structure
 */
interface LeaveState {
  leaves: ILeaveListPayload[];
  loading: boolean;
  error: string | null;
}

/**
 * Initial state
 */
const initialState: LeaveState = {
  leaves: [],
  loading: false,
  error: null,
};

/**
 * Slice
 */
const leaveSlice = createSlice({
  name: "leaves",
  initialState,

  // for sync actions (not needed now, keep empty)
  reducers: {},

  /**
   * Handle async states
   */
  extraReducers: (builder) => {
    builder
      // API call started Fetching Leave List
      .addCase(fetchLeaves.pending, (state) => {
        state.loading = true;
        state.error = null; // reset error
      })
      .addCase(fetchLeaves.fulfilled, (state, action) => {
        state.loading = false;
        state.leaves = action.payload.reverse(); // latest on top
      })
      .addCase(fetchLeaves.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string; // use actual error
      })

      // API call started Delete Leave
      .addCase(deleteLeave.fulfilled, (state, action) => {
        state.leaves = state.leaves.filter(
          (item) => item.id !== action.payload,
        );
      })
      .addCase(deleteLeave.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // API call started Leave add
      .addCase(addLeave.fulfilled, (state, action) => {
        state.leaves.unshift(action.payload); // add at top
      })
      .addCase(addLeave.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // API call started Leave update
      .addCase(updateLeave.fulfilled, (state, action) => {
        state.leaves = state.leaves.map((item) =>
          item.id === action.payload.id ? action.payload : item,
        );
      })
      .addCase(updateLeave.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export default leaveSlice.reducer;
