import { z } from "zod";

export const ProductSchema = z.object({
  id: z.uuid("ID inválido, debe ser un UUID válido"),

  name: z
    .string("El nombre debe ser una cadena de texto")
    .min(1, "El nombre es obligatorio")
    .max(100, "El nombre no puede superar los 100 caracteres"),

  description: z
    .string("La descripción debe ser una cadena de texto")
    .max(500, "La descripción no puede superar los 500 caracteres")
    .optional(),

  sku: z
    .string("El SKU debe ser una cadena de texto")
    .min(1, "El SKU es obligatorio")
    .max(50, "El SKU no puede superar los 50 caracteres"),

  price: z
    .coerce
    .number()
    .positive("El precio debe ser mayor que 0"),
  
  stock: z
    .coerce
    .number()
    .int("El stock debe ser un número entero")
    .nonnegative("El stock no puede ser negativo"),
  
  categoriesId: z
    .union([z.string(), z.array(z.string())])
    .transform(val => {
      if (Array.isArray(val)) return val;
      if (val.includes(',')) return val.split(',').map(v => v.trim());
      return [val];
    })
    .pipe(z.array(z.uuid()).min(1, "Debe seleccionar al menos una categoría")),
  });

export const ProductFilterSchema = z.object({
  page: z.coerce.number().optional().default(0),
  size: z.coerce.number().optional().default(10),
  status: z.enum(["ENABLE", "DISABLE"]).optional().default("ENABLE"),
  name: z.string().optional(),
  minPrice: z.coerce.number().optional().default(0),
  maxPrice: z.coerce.number().optional().default(500),
  categoriesId: z.array(z.string()).optional(),
});


export const CreateProductSchema = ProductSchema.omit({
  id: true,
});

export const UpdateProductSchema = CreateProductSchema.partial();

export const ProductIdParamSchema = z.object({
  id: z.uuid("ID inválido, debe ser un UUID válido"),
});

export type CreateProductRequest = z.infer<typeof CreateProductSchema>;
export type UpdateProductRequest = z.infer<typeof UpdateProductSchema>;