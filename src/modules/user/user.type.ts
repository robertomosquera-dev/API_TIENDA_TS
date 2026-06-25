
import { Prisma } from "../../generated/prisma/client.js";
import { Status } from "../../type/status.js";
export const userDetailsArgs = {
  omit: {
    password: true,
    createdAt: true,
    updatedAt: true,
  },
} satisfies Prisma.UserDefaultArgs;

export const userTotalArgs = {
  select: {
    id: true,
    firstName: true,
    lastName: true,
    email: true,
    address: true,
    orders: {
      select: {
        _count: true,
      },
    },
    roles: {
      select: {
        name: true,
      },
    },
  },
} satisfies Prisma.UserDefaultArgs;

export type UserFilter = {
  page?:number,
  size?:number,
  status?:Status | undefined,
  lastName?:string | undefined
};


export type UserDetails = Prisma.UserGetPayload<typeof userDetailsArgs>;
export type UserTotal = Prisma.UserGetPayload<typeof userTotalArgs>;