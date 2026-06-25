import { z } from "zod";

export const CategorySchema = z.object({
  id: z.uuid("ID inválido, debe ser un UUID válido"),

  name: z
    .string()
    .min(1, "El nombre es obligatorio")
    .max(100, "El nombre no puede superar los 100 caracteres"),

  description: z
    .string()
    .max(500, "La descripción no puede superar los 500 caracteres")
    .optional(),
});

export const CategoryFilterSchema = z.object({
  page: z.coerce.number().optional().default(0),
  size: z.coerce.number().optional().default(10),
  status: z.enum(["ENABLE", "DISABLE"]).optional().default("ENABLE"),
});

export const CreateCategorySchema = CategorySchema.omit({
  id: true,
});

export const UpdateCategorySchema = CreateCategorySchema.partial();

export const CategoryIdParamSchema = z.object({
  id: z.uuid("ID inválido, debe ser un UUID válido"),
});

export type CreateCategoryRequest = z.infer<typeof CreateCategorySchema>;
export type UpdateCategoryRequest = z.infer<typeof UpdateCategorySchema>;