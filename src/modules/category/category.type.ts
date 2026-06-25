import {Prisma} from '../../generated/prisma/client.js';
import {Status} from "../../type/status.js";

export type CategoryFilter = {
  page?:number,
  size?:number,
  status?:Status
};

export const categoryDetailsArgs = {
  omit: {
    createdAt : true
  }
} satisfies Prisma.CategoryDefaultArgs;

export type CategoryDetails = Prisma.CategoryGetPayload<typeof categoryDetailsArgs>; 