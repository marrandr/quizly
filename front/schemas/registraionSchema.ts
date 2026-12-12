import * as z from "zod";

const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(20, "Password must be 20 characters or fewer")
  .refine((val) => !/\s/.test(val), {
    message: "Password cannot contain spaces.",
  })
  .refine((val) => /[a-z]/.test(val), {
    message: "Password must include a lowercase letter.",
  })
  .refine((val) => /[A-Z]/.test(val), {
    message: "Password must include an uppercase letter.",
  })
  .refine((val) => /\d/.test(val), {
    message: "Password must include a digit.",
  })
  .refine((val) => /[^A-Za-z0-9\s]/.test(val), {
    message: "Password must include a special character.",
  });

export const registrationSchema = z.object({
  username: z
    .string()
    .trim()
    .min(5, "Username must be at least 5 characters")
    .max(20, "Only letters and numbers are allowed.")
    .regex(/^[a-zA-Z0-9]+$/, "Only letters and numbers are allowed.")
    .transform((val) => val.toLowerCase()),
  email: z
    .string()
    .trim()
    .min(3, "Email must be at least 3 characters")
    .max(50, "Email must be 50 characters or fewer")
    .email("Enter a valid email address.")
    .transform((val) => val.toLowerCase()),
  password: passwordSchema,
});
