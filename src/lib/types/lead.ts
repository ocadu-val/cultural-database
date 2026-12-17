import * as z from "zod";

export const LeadSchema = z.object({
  name: z.string().min(3),
  email: z.email(),
  organization: z.string().optional(),
  message: z.string().min(10).max(2000),
  origin: z.enum(["contact", "concierge"]),
});

export type Lead = z.infer<typeof LeadSchema>;
