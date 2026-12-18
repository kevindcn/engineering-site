import { z } from "zod";

export const signInSchema = z.object({
  email: z.string().trim().pipe(z.email()),
  password: z.string().min(8).max(128),
});

export const signUpSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().pipe(z.email()),
  password: z.string().min(8).max(128),
});

export type SignInInput = z.infer<typeof signInSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;

