import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiService } from "../services/api";
import type { ChangePasswordFormData } from "../validations";

interface ChangePasswordState {
  loading: boolean;
  error: string | null;
}

const initialState: ChangePasswordState = {
  loading: false,
  error: null,
};

/**
 * 🔥 Change Password Thunk
 */
export const changePassword = createAsyncThunk<
  string,
  ChangePasswordFormData,
  { rejectValue: string }
>("auth/changePassword", async (data, { rejectWithValue }) => {
  try {
    // ✅ Get logged-in user (ONLY for ID)
    const authUser = JSON.parse(localStorage.getItem("authUser") || "{}");

    if (!authUser?.id) {
      return rejectWithValue("User not logged in");
    }

    // 🔥 1. Fetch user from API (REAL DATA)
    const res = await apiService.get(`/users/${authUser.id}`);
    const user: any = res.data;

    // ❌ Validate old password using API data
    if (user.password !== data.oldPassword) {
      return rejectWithValue("Current password is incorrect");
    }

    // ❌ Prevent same password
    if (data.oldPassword === data.newPassword) {
      return rejectWithValue("New password must be different");
    }

    // 🔥 2. Update password in API
    const updateRes = await apiService.patch(`/users/${authUser.id}`, {
      password: data.newPassword,
    });

    const updatedUser = updateRes.data;

    // 🔥 3. Sync localStorage (only for UI/session)
    localStorage.setItem(
      "authUser",
      JSON.stringify({
        ...authUser,
        password: data.newPassword,
      }),
    );

    return "Password changed successfully";
  } catch (error: any) {
    return rejectWithValue(error?.response?.data || "Something went wrong");
  }
});

/**
 * Slice
 */
const changePasswordSlice = createSlice({
  name: "changePassword",
  initialState,
  reducers: {
    clearChangePasswordError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // pending
      .addCase(changePassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // fulfilled
      .addCase(changePassword.fulfilled, (state) => {
        state.loading = false;
      })

      // rejected
      .addCase(changePassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearChangePasswordError } = changePasswordSlice.actions;

export default changePasswordSlice.reducer;
