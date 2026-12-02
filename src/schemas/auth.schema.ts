import * as zod from "zod";
//register schema
export const myRegisterSchema = zod
  .object({
    name: zod
      .string()
      .nonempty("name is required")
      .min(3, "min length is 3 chars")
      .max(10, "max length is 10 chars"),

    email: zod.string().nonempty("email is required").email("invalid email"),

    phone: zod
      .string()
      .nonempty("phone is required")
      .regex(/^01[0125][0-9]{8}$/, "invalid phone number"),

    password: zod
      .string()
      .nonempty("password is required")
      .regex(
        /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
        "Password must contain uppercase, lowercase, number and special character (8-16 characters)",
      ),

    rePassword: zod.string().nonempty("rePassword is required"),
  })
  .refine((object) => object.password === object.rePassword, {
    message: "password & rePassword not matched",
    path: ["rePassword"],
  });
export type RegisterSchemaType = zod.infer<typeof myRegisterSchema>;
//Login schema
export const loginSchema = zod.object({
  email: zod.string().nonempty("email is required"),

  password: zod
    .string()
    .nonempty("password is required")
    .regex(
      /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/,
      "Password must contain uppercase, lowercase, number and special character (8-16 characters)",
    ),
});
export type LoginType = zod.infer<typeof loginSchema>;
