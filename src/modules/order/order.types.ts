import { Prisma } from "../../generated/prisma/client.js";

export const ORDER_STATUS = {
  PENDING: "PENDING",
  PAID: "PAID",
  PROCESSING: "PROCESSING",
  DELIVERED: "DELIVERED",
  CANCELLED: "CANCELLED",
} as const;

export type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];

export const orderDetailsArgs = {
  select: {
    id: true,
    createdAt: true,
    updatedAt: true,
    total: true,
    _count:true,
    user: {
      select: {
        id: true,
        firstName: true,
        lastName: true,
      },
    }
  }
} satisfies Prisma.OrderDefaultArgs;

export const orderWithItemsAndUserArgs = {
  select: {
    id: true,
    user: {
      select: {
        id: true,
        firstName: true,
        lastName: true,
      },
    },
    status: true,
    total: true,
    createdAt: true,
    orderItems: {
      select: {
        id: true,
        product: {
          select: {
            name: true,
          },
        },
        quantity: true,
        unitPrice: true,
        subtotal: true,
      },
    },
  },
} satisfies Prisma.OrderDefaultArgs;


export type orderWithItemsAndUser = Prisma.OrderGetPayload<typeof orderWithItemsAndUserArgs>;
export type orderDetails = Prisma.OrderGetPayload<typeof orderDetailsArgs>;