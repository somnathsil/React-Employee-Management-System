import type { IEmployeeList } from "../types/employee.types";
import { apiService } from "./api";

// Get all employees
export const getEmployees = async (): Promise<IEmployeeList[]> => {
  const res = await apiService.get<IEmployeeList[]>("/employees");
  return res.data;
};

// Get single employee
export const getEmployeeById = async (id: string): Promise<IEmployeeList> => {
  const res = await apiService.get<IEmployeeList>(`/employees/${id}`);
  return res.data;
};

// Create employee
export const createEmployee = async (
  data: IEmployeeList,
): Promise<IEmployeeList> => {
  const res = await apiService.post<IEmployeeList>("/employees", data);
  return res.data;
};

// Update employee
export const updateEmployee = async (
  id: string,
  data: Partial<IEmployeeList>,
): Promise<IEmployeeList> => {
  const res = await apiService.put<IEmployeeList>(`/employees/${id}`, data);
  return res.data;
};

// Delete employee
export const deleteEmployee = async (id: string): Promise<void> => {
  await apiService.delete(`/employees/${id}`);
};

/****** This file is not needed any more because I am using RTK so all API calls is fetching from Slice but in future if neededthats why i am not delete this file ******/
