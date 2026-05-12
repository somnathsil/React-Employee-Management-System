import { Route } from "react-router-dom";
import AdminLayout from "../layouts/admin/AdminLayout";
import AdminGuard from "../guards/AdminGuard";
import Dashboard from "../pages/admin/Dashboard/Dashboard";
import { EmployeeAddEdit, EmployeeList } from "../pages/admin/Employee";
import { DepartmentAddEdit, DepartmentList } from "../pages/admin/Department";
import { RoleAddEdit, RoleList } from "../pages/admin/Role";
import LeaveManagementList from "../pages/admin/LeaveManagement/LeaveManagementList";
import LeaveManagementAdd from "../pages/admin/LeaveManagement/LeaveManagementAdd";
import UserList from "../pages/admin/User/UserList";
import UserAdd from "../pages/admin/User/UserAdd";
import UserEdit from "../pages/admin/User/UserEdit";
import LeaveManagementEdit from "../pages/admin/LeaveManagement/LeaveManagementEdit";
import ChangePassword from "../pages/common/ChangePassword";
import SalaryList from "../pages/admin/Salary/SalaryList";
import SalaryAddEdit from "../pages/admin/Salary/SalaryAddEdit";

const AdminRoutes = (
  <Route element={<AdminGuard />}>
    <Route element={<AdminLayout />}>
      <Route path="/dashboard" element={<Dashboard />}></Route>

      <Route path="/user/list" element={<UserList />}></Route>
      <Route path="/user/add" element={<UserAdd />}></Route>
      <Route path="/user/edit/:id" element={<UserEdit />}></Route>

      <Route path="/employee/add" element={<EmployeeAddEdit />} />
      <Route path="/employee/edit/:id" element={<EmployeeAddEdit />} />
      <Route path="/employee/list" element={<EmployeeList />} />

      <Route path="/department/add" element={<DepartmentAddEdit />}></Route>
      <Route
        path="/department/edit/:id"
        element={<DepartmentAddEdit />}
      ></Route>
      <Route path="/department/list" element={<DepartmentList />}></Route>

      <Route path="/role/list" element={<RoleList />}></Route>
      <Route path="/role/add" element={<RoleAddEdit />}></Route>
      <Route path="/role/edit/:id" element={<RoleAddEdit />}></Route>

      <Route path="/leave/list" element={<LeaveManagementList />}></Route>
      <Route path="/leave/add" element={<LeaveManagementAdd />}></Route>
      <Route path="/leave/edit/:id" element={<LeaveManagementEdit />}></Route>

      <Route path="/salary/list" element={<SalaryList />}></Route>
      <Route path="/salary/add" element={<SalaryAddEdit />}></Route>
      <Route path="/salary/edit/:id" element={<SalaryAddEdit />}></Route>

      <Route path="/change-password" element={<ChangePassword />}></Route>
    </Route>
  </Route>
);

export default AdminRoutes;
