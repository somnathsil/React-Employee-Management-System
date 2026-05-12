import { z } from "zod";

export const UserSchema = z.object({
  username: z.string().nonempty("Username is required"),
  email: z
    .string()
    .nonempty("Email is required")
    .email("Invalid email address"),
  status: z.boolean(),
});

export type UserFormData = z.infer<typeof UserSchema>;
