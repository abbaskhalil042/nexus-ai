import { z } from "zod";

export const registerSchema = z.object({
  email: z.email({ pattern: z.regexes.unicodeEmail }).toLowerCase(),
  name: z.string().min(3, "Name must be of 3 character"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128),
});

export const loginSchema = z.object({
  email: z.email({ pattern: z.regexes.unicodeEmail }).toLowerCase(),
  password: z.string().min(1, "Password is required"),
});

//! i can do this -  Reuse the email rule from registerSchema instead of repeating it
// const loginSchema = registerSchema.pick({ email: true });

// const register=registerSchema.safeParse()

// const login=loginSchema.safeParse()
