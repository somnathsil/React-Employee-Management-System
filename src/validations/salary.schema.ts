import { z } from "zod";

export const SalarySchema = z.object({
  employee_name: z.string().nonempty("Employee name is required"),
  employee_id: z.string().nonempty("Employee id is required"),
  role: z.string().nonempty("Role is required"),
  pf: z.string().nonempty("Provident fund is required"),
  salary: z.string().nonempty("Salary is required"),
  status: z.boolean(),
});

export type SalaryFormData = z.infer<typeof SalarySchema>;
