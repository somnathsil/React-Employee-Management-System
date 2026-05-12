import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { startLoading, stopLoading } from "./loaderSlice";
import { apiService } from "../services/api";
import type {
  IDeleteRolePayload,
  IRoleAddPayload,
  IRoleListPayload,
  IRoleUpdatePayload,
} from "../types/role.types";

/**
 * Async Thunk (API call)
 * This replaces your service usage inside components
 */
export const fetchRole = createAsyncThunk(
  "roles/fetchRole",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      dispatch(startLoading()); //  start
      // Add 1 seconds delay (simulate loading)
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const res = await apiService.get<IRoleListPayload[]>("/roles");
      return res.data;
    } catch (error: any) {
      // Better error handling (industry standard)
      return rejectWithValue(error?.response?.data || "Something went wrong");
    } finally {
      dispatch(stopLoading()); //  stop (always runs)
    }
  },
);

export const deleteRole = createAsyncThunk<
  string, // return type (we return id)
  IDeleteRolePayload, // argument type
  { rejectValue: string } // error type
>("roles/deleteRole", async ({ id }, { rejectWithValue }) => {
  try {
    await apiService.delete(`/roles/${id}`);
    return id;
  } catch (error: any) {
    return rejectWithValue(error?.response?.data || "Delete failed");
  }
});

export const addRole = createAsyncThunk<
  IRoleListPayload,
  IRoleAddPayload,
  { rejectValue: string }
>(
  "roles/addRole",
  async (
    data: IRoleAddPayload,
    { rejectWithValue }: { rejectWithValue: (value: string) => any },
  ) => {
    try {
      const res = await apiService.post("/roles", data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Add failed");
    }
  },
);

export const updateRole = createAsyncThunk<
  IRoleListPayload,
  IRoleUpdatePayload,
  { rejectValue: string }
>(
  "roles/updateRole",
  async (
    payload: IRoleUpdatePayload,
    { rejectWithValue }: { rejectWithValue: (value: string) => any },
  ) => {
    try {
      const { id, ...data } = payload;
      const res = await apiService.put(`/roles/${id}`, data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Update failed");
    }
  },
);

/**
 * State structure
 */
interface RoleState {
  roles: IRoleListPayload[];
  loading: boolean;
  error: string | null;
}

/**
 * Initial state
 */
const initialState: RoleState = {
  roles: [],
  loading: false,
  error: null,
};

/**
 * Slice
 */
const roleSlice = createSlice({
  name: "roles",
  initialState,

  // for sync actions (not needed now, keep empty)
  reducers: {},

  /**
   * Handle async states
   */
  extraReducers: (builder) => {
    builder
      // API call started Fetching List
      .addCase(fetchRole.pending, (state) => {
        state.loading = true;
        state.error = null; // reset error
      })
      .addCase(fetchRole.fulfilled, (state, action) => {
        state.loading = false;
        // state.roles = action.payload;
        state.roles = [...action.payload].reverse(); // latest on top
      })
      .addCase(fetchRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string; // use actual error
      })

      // API call started Delete
      .addCase(deleteRole.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteRole.fulfilled, (state, action) => {
        state.loading = false;
        state.roles = state.roles.filter((role) => role.id !== action.payload);
      })
      .addCase(deleteRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // API call started Role add
      .addCase(addRole.fulfilled, (state, action) => {
        state.roles.unshift(action.payload); // add at top
      })
      .addCase(addRole.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      .addCase(updateRole.fulfilled, (state, action) => {
        // const index = state.employees.findIndex(
        //   (emp) => emp.id === action.payload.id,
        // );

        // if (index !== -1) {
        //   state.employees[index] = action.payload; // update in same position
        // }
        state.roles = state.roles.map((role) =>
          role.id === action.payload.id ? action.payload : role,
        );
      })
      .addCase(updateRole.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export default roleSlice.reducer;
