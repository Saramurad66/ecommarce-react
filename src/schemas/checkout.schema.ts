import * as z from "zod";

// payment schema
export const checkoutSchema = z.object({
  details: z.string().nonempty("detailes is required"),

  phone: z
    .string()
    .nonempty("phone is required")
    .regex(/^01[0215][0-9]{8}$/, "invalid phone number"),
  city: z.string().nonempty("city is required"),
});
export type checkoutSchemaType = z.infer<typeof checkoutSchema>;