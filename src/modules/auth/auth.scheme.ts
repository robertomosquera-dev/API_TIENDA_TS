import z from "zod";

export const LoginScheme = z.object({
  email : z.email().min(5).max(255),
  password : z.string().min(1).max(255)
});

export type LoginRequest = z.infer<typeof LoginScheme>;