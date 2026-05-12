import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { startLoading, stopLoading } from "./loaderSlice";
import type {
  IDeleteUserPayload,
  IUserAddPayload,
  IUserListPayload,
  IUserUpdatePayload,
} from "../types/user.types";
import { apiService } from "../services/api";

/**
 * Async Thunk (API call)
 * This replaces your service usage inside components
 */
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { dispatch, rejectWithValue }) => {
    try {
      dispatch(startLoading()); //  start
      // Add 1 seconds delay (simulate loading)
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const res = await apiService.get<IUserListPayload[]>("/users");
      return res.data;
    } catch (error: any) {
      // Better error handling (industry standard)
      return rejectWithValue(error?.response?.data || "Something went wrong");
    } finally {
      dispatch(stopLoading()); //  stop (always runs)
    }
  },
);

export const deleteUser = createAsyncThunk<
  string, // return type (we return id)
  IDeleteUserPayload, // argument type
  { rejectValue: string } // error type
>("users/deleteUser", async ({ id }, { rejectWithValue }) => {
  try {
    await apiService.delete(`/users/${id}`);
    return id;
  } catch (error: any) {
    return rejectWithValue(error?.response?.data || "Delete failed");
  }
});

export const addUser = createAsyncThunk<
  IUserListPayload,
  IUserAddPayload,
  { rejectValue: string }
>(
  "users/addUser",
  async (
    data: IUserAddPayload,
    { rejectWithValue }: { rejectWithValue: (value: string) => any },
  ) => {
    try {
      const res = await apiService.post("/users", data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Add failed");
    }
  },
);

export const updateUser = createAsyncThunk<
  IUserListPayload,
  IUserUpdatePayload,
  { rejectValue: string }
>(
  "users/updateUser",
  async (
    payload: IUserUpdatePayload,
    { rejectWithValue }: { rejectWithValue: (value: string) => any },
  ) => {
    try {
      const { id, ...data } = payload;
      const res = await apiService.put(`/users/${id}`, data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data || "Update failed");
    }
  },
);

/**
 * State structure
 */
interface UserState {
  users: IUserListPayload[];
  loading: boolean;
  error: string | null;
}

/**
 * Initial state
 */
const initialState: UserState = {
  users: [],
  loading: false,
  error: null,
};

/**
 * Slice
 */
const userSlice = createSlice({
  name: "users",
  initialState,

  // for sync actions (not needed now, keep empty)
  reducers: {},

  /**
   * Handle async states
   */
  extraReducers: (builder) => {
    builder
      // API call started Fetching List
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null; // reset error
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = [...action.payload].reverse(); // latest on top
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string; // use actual error
      })

      // API call started Delete
      .addCase(deleteUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.filter((user) => user.id !== action.payload);
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // API call started User add
      .addCase(addUser.fulfilled, (state, action) => {
        state.users.unshift(action.payload); // add at top
      })
      .addCase(addUser.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // API call started User update
      .addCase(updateUser.fulfilled, (state, action) => {
        state.users = state.users.map((user) =>
          user.id === action.payload.id ? action.payload : user,
        );
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export default userSlice.reducer;
