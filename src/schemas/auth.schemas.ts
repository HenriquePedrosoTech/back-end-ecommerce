import { z } from "zod";

const registerSchema = z.object({
  name: z.string().min(3, "Name must be more then 3 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must have at least 6 characters"),
  role: z.enum(["admin", "customer"]).optional().default("customer"),
});

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

export { registerSchema, loginSchema };