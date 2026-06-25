import { z } from "zod";
import { STATUS } from "../../type/status.js";

export const CreateUserSchema = z.object({
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  email: z.email("Email inválido"),
  address: z.string().min(1).max(255).optional(),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
  roleIds: z.array(z.uuid()).min(1, "Debe asignar al menos un rol"),
});

export const UserFilterSchema = z.object({
  page: z.coerce.number().optional().default(1),
  size: z.coerce.number().optional().default(10),
  status: z.enum([STATUS.ENABLE,STATUS.DISABLE]).optional(),
  lastName: z.string().optional()
});

export const UpdateUserSchema = CreateUserSchema.omit({
  password: true,
  roleIds: true,
}).partial();

export const ChangePasswordSchema = z.object({
  oldPassword: z.string().min(1),
  newPassword: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
});

export const UserIdParamSchema = z.object({
  id: z.uuid("ID inválido, debe ser un UUID válido"),
});

export type CreateUserRequest = z.infer<typeof CreateUserSchema>;
export type UpdateUserRequest = z.infer<typeof UpdateUserSchema>;
export type ChangePasswordRequest = z.infer<typeof ChangePasswordSchema>;