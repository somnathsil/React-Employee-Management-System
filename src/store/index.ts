import loaderReducer from "./loaderSlice";
import employeeReducer from "./employeeSlice";
import departmentReducer from "./departmentSlice";
import roleReducer from "./roleSlice";
import userReducer from "./userSlice";
import salaryReduer from "./salarySlice";
import leaveReducer from "./leaveSlice";
import changePasswordReducer from "./changePasswordSlice";
import { configureStore } from "@reduxjs/toolkit";

// Create ONE global store
export const store = configureStore({
  reducer: {
    // key = state name (useSelector: state.employees)
    employees: employeeReducer,
    departments: departmentReducer,
    roles: roleReducer,
    users: userReducer,
    leaves: leaveReducer,
    salary: salaryReduer,
    changePassword: changePasswordReducer,
    loader: loaderReducer,
  },
});

// Types for TS (VERY IMPORTANT for RTK usage)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
