import {
  UserDetails,
  userDetailsArgs,
  UserFilter,
  userTotalArgs,
  UserTotal,
} from "./user.type.js";

import {
  ChangePasswordRequest,
  UpdateUserRequest,
  CreateUserRequest,
} from "./user.schemes.js";

import { prisma } from "../../config/prisma.js";

import bcrypt from 'bcrypt';
import { Prisma, User } from "../../generated/prisma/client.js";

export const create = async (
  request: CreateUserRequest,
): Promise<UserDetails> => {

  const exits = await prisma.user.findUnique({where:{email:request.email}});

  if(exits){
    throw new Error("Ya exite un usuario con ese email");
  }

  const hash = await bcrypt.hash(request.password,10);

  const {roleIds, ...rest} = request;

  return await prisma.user.create({
    data: {
      ...rest,
      address: request.address ?? null,
      password: hash,
      roles: {
        connect: roleIds.map( id => ({id}))
      }
    },
    ...userDetailsArgs,
  });
  
};

export const findAll = async (filter: UserFilter): Promise<UserDetails[]> => {
  const { page = 0, size = 10, status, lastName } = filter;

  return await prisma.user.findMany({
    where: {
      ...(status ? { status } : {}),
      ...(lastName
        ? {
            lastName: {
              contains: lastName,
              mode: "insensitive",
            },
          }
        : {}),
    },
    skip: (page - 1) * size,
    take: size,
    ...userDetailsArgs,
  });
};

export const findById = async (id: string): Promise<UserTotal> => {
  const user = await prisma.user.findUnique({
    where: { id },
    ...userTotalArgs,
  });
  if (!user) {
    throw new Error("User no encontrado");
  }
  return user;
};

export const findByEmailForLoging = async (email: string): Promise<User> => {
  const user = await prisma.user.findUnique({
    where: { email },  
  });
  if (!user) {
    throw new Error("User no encontrado");
  }
  return user;
};

export const changePassword = async (
  userId: string,
  request: ChangePasswordRequest
): Promise<void> => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      password: true
    }
  });
  
  if (!user) {
    throw new Error("Usuario no encontrado");
  }
  
  const valid = await bcrypt.compare(request.oldPassword,user.password);

  if (!valid) {
    throw new Error("Contraseña incorrecta");
  }
  
  await prisma.user.update({
    where: { id: userId },
    data: {
      password: await bcrypt.hash(request.newPassword,10)
    }
  });
};