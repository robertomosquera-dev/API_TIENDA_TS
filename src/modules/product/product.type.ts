import z from 'zod';
import {Prisma} from '../../generated/prisma/client.js';
import {Status} from '../../type/status.js';
import {ProductFilterSchema} from "./product.schemes.js";

export const productDetailsArgs = {
  omit: {
    createdAt:false,
    updatedAt:false
  }
} satisfies Prisma.ProductDefaultArgs;

export type ProductFilter = z.infer<typeof ProductFilterSchema>

export const productWithCategoriesAndImgArgs = {
  include: {
    categories: {
      select: { id: true, name: true },
    },
    images : {
      select: {
        path:true
      }
    }
  },
} satisfies Prisma.ProductDefaultArgs;

export type ProductWithCategories = Prisma.ProductGetPayload<typeof productWithCategoriesAndImgArgs>; 
export type ProductDetails = Prisma.ProductGetPayload<typeof productDetailsArgs>;

