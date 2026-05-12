import { z } from "zod";

export const LeaveSchema = z
  .object({
    employee_name: z.string().nonempty("Name is required"),
    leave_type: z.string().nonempty("Leave type is required"),

    // single date (for casual)
    date: z.string().optional(),

    // range dates
    start_date: z.string().optional(),
    end_date: z.string().optional(),

    reason: z.string().nonempty("Reason is required"),

    status: z.string().refine((val) => ["0", "1", "2"].includes(val), {
      message: "Status is required",
    }),
  })
  .superRefine((data, ctx) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const isRangeType =
      data.leave_type === "sick" || data.leave_type === "privilege";

    // ✅ CASE 1: Sick / Privilege → require start & end
    if (isRangeType) {
      if (!data.start_date) {
        ctx.addIssue({
          path: ["start_date"],
          message: "Start date is required",
          code: z.ZodIssueCode.custom,
        });
      }

      if (!data.end_date) {
        ctx.addIssue({
          path: ["end_date"],
          message: "End date is required",
          code: z.ZodIssueCode.custom,
        });
      }

      if (data.start_date && data.end_date) {
        const start = new Date(data.start_date + "T00:00:00");
        const end = new Date(data.end_date + "T00:00:00");

        // ❌ past restriction
        if (start < today) {
          ctx.addIssue({
            path: ["start_date"],
            message: "Start date cannot be in the past",
            code: z.ZodIssueCode.custom,
          });
        }

        // ❌ end before start
        if (end < start) {
          ctx.addIssue({
            path: ["end_date"],
            message: "End date must be after start date",
            code: z.ZodIssueCode.custom,
          });
        }
      }
    }

    // ✅ CASE 2: Casual → require single date
    else {
      if (!data.date) {
        ctx.addIssue({
          path: ["date"],
          message: "Date is required",
          code: z.ZodIssueCode.custom,
        });
      } else {
        const selected = new Date(data.date + "T00:00:00");

        if (selected < today) {
          ctx.addIssue({
            path: ["date"],
            message: "Date cannot be in the past",
            code: z.ZodIssueCode.custom,
          });
        }
      }
    }
  });

export type LeaveFormData = z.infer<typeof LeaveSchema>;
