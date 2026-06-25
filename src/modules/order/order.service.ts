import { prisma } from '../../config/prisma.js';
import { CreateOrder,OrderFilter } from './order.schemes.js';
import {
  ORDER_STATUS,
  orderWithItemsAndUserArgs,
  orderWithItemsAndUser,
  orderDetails,
  orderDetailsArgs,
  OrderStatus
} from './order.types.js';

export const create = async (request: CreateOrder) : Promise<orderWithItemsAndUser> => {
  const { items, userId } = request;

  return await prisma.$transaction(async (tx) => {
    const productIds = items.map(item => item.productId);

    const products = await tx.product.findMany({
      where: {
        id: { in: productIds },
        status: 'ENABLE',
      },
    });

    if (productIds.length !== products.length) {
      throw new Error("Algunos productos no fueron encontrados o están inactivos");
    }

    const productMap = new Map(products.map(prod => [prod.id, prod]));

    const itemsOrder: {
      productId: string;
      quantity: number;
      unitPrice: number;
      subtotal: number;
    }[] = [];

    for (const i of items) {
      const product = productMap.get(i.productId)!;

      if (product.stock < i.quantity) {
        throw new Error(`Stock insuficiente para el producto ${product.name}`);
      }

      await tx.product.update({
        where: { id: i.productId },
        data: { stock: product.stock - i.quantity },
      });

      const unitPrice = product.price.toNumber();

      itemsOrder.push({
        productId: product.id,
        quantity: i.quantity,
        unitPrice,
        subtotal: unitPrice * i.quantity,
      });
    }

    const total = itemsOrder.reduce((acc, item) => acc + item.subtotal, 0);

    return await tx.order.create({
      data: {
        userId,
        total,
        status: ORDER_STATUS.PENDING,
        orderItems: {
          createMany: { data: itemsOrder },
        },
      },
      ...orderWithItemsAndUserArgs,
    });
  });
};

export const findById = async (id:string) : Promise<orderWithItemsAndUser> => {
  const order = await prisma.order.findUnique({
    where:{id},
    ...orderWithItemsAndUserArgs
  });
  if(!order) {
    throw new Error("Order no encontrada");
  }
  return order;
}

export const findAll = async (filter: OrderFilter): Promise<orderDetails[]> => {
  const { page = 0, size = 10, status, userId, minTotal = 0, maxTotal } = filter;

  return await prisma.order.findMany({
    where: {
      ...(status ? { status } : {}),
      ...(userId ? { userId } : {}),
      total: {
        gte: minTotal,
        ...(maxTotal ? { lte: maxTotal } : {}),
      },
    },
    skip: page * size,
    take: size,
    ...orderDetailsArgs,
  });
};