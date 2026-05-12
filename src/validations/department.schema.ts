import { z } from "zod";

export const DepartmentSchema = z.object({
  department_name: z.string().nonempty("Department name is required"),
  status: z.boolean(),
});

export type DepartmentFormData = z.infer<typeof DepartmentSchema>;
