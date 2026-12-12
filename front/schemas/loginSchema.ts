import * as z from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .max(50, "Email must be 50 characters or fewer")
    .email("Enter a valid email address.")
    .transform((val) => val.toLowerCase()),
  password: z
    .string()
    .min(1, "Password is required.")
    .max(20, "Password must be 20 characters or fewer"),
});
