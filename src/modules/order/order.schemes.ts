import z from "zod";

const OrderItemSchema = z.object({
  productId: z.uuid(),
  quantity: z.number().int().positive("La cantidad debe ser mayor a 0"),
});

export const OrderSchema = z.object({
  userId: z.uuid(),
  items: z.array(OrderItemSchema).min(1, "Debe haber al menos un item"),
});

export const OrderIdParamSchema = z.object({
  id: z.uuid("ID inválido, debe ser un UUID válido"),
});

export const OrderFilterSchema = z.object({
  page: z.coerce.number().optional().default(0),
  size: z.coerce.number().optional().default(10),
  status: z.enum(["PENDING", "PAID", "PROCESSING", "DELIVERED", "CANCELLED"]).optional(),
  userId: z.uuid().optional(),
  minTotal: z.coerce.number().optional().default(0),
  maxTotal: z.coerce.number().optional(),
});

export type OrderFilter = z.infer<typeof OrderFilterSchema>;

export type CreateOrder = z.infer<typeof OrderSchema>;