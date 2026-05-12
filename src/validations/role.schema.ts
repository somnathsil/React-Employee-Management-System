import { z } from "zod";

export const RoleSchema = z.object({
  role_name: z.string().nonempty("Role name is required"),
  status: z.boolean(),
});

export type RoleFormData = z.infer<typeof RoleSchema>;
