import z from "zod";



export const PatientRegisterZodSchema = z.object({
  name: z.string("Not a string").min(3, "Name must be at least 3 characters long").max(20),
  email: z.email("Input a valid email"),
  password: z
  .string()
  .min(8, "Password must be at least 8 characters long")
  .max(32, "Password cannot exceed 32 characters")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[0-9]/, "Password must contain at least one number")
  .regex(/[@$!%*?&#]/, "Password must contain at least one special character (@$!%*?&#)"),

  Patient: z.object({
    contactNumber: z.string().optional(),
  }).optional(),
});