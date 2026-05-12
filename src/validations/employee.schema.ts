import { z } from "zod";

export const EmployeeSchema = z.object({
  name: z.string().nonempty("Name is required"),

  email: z
    .string()
    .nonempty("Email is required")
    .email("Invalid email address"),

  phone: z
    .string()
    .nonempty("Phone number is required")
    .regex(/^[0-9]+$/, "Only numbers are allowed")
    .min(10, "Phone must be 10 digits")
    .max(10, "Phone must be 10 digits"),

  role: z.string().nonempty("Role is required"),

  joiningDate: z.string().nonempty("Joining date is required"),

  status: z.boolean(),
});

export type EmployeeFormData = z.infer<typeof EmployeeSchema>;
