import {
  LayoutDashboard,
  Users,
  User,
  ClipboardList,
  Settings,
  Wallet,
} from "lucide-react";

export interface SidebarMenuItem {
  label: string;
  path?: string;
  icon?: any;
  children?: SidebarMenuItem[];
}

export const sidebarMenu: SidebarMenuItem[] = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Admin Users",
    path: "/user/list",
    icon: User,
  },
  {
    label: "Employees",
    icon: Users,
    children: [
      {
        label: "Employee List",
        path: "/employee/list",
      },
      {
        label: "Department List",
        path: "/department/list",
      },
      {
        label: "Role List",
        path: "/role/list",
      },
    ],
  },
  {
    label: "Leave Management",
    path: "/leave/list",
    icon: ClipboardList,
  },
  {
    label: "Salary Structure",
    path: "/salary/list",
    icon: Wallet,
  },
  {
    label: "Change Password",
    path: "/change-password",
    icon: Settings,
  },
];
