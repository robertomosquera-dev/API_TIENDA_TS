import {
  CreateCategoryRequest,
  UpdateCategoryRequest,
} from "./category.schemes.js";
import {
  CategoryDetails,
  categoryDetailsArgs,
  CategoryFilter,
} from "./category.type.js";
import { STATUS } from "../../type/status.js";
import { prisma } from "../../config/prisma.js";
import { log } from "../../config/logger.config.js";
import { Prisma } from "../../generated/prisma/client.js";

export const create = async (
  request: CreateCategoryRequest,
): Promise<CategoryDetails> => {
  log.info({ name: request.name }, "Creando categoría");

  const category = await prisma.category.create({
    data: {
      ...request,
      description: request.description ?? null,
    },
    ...categoryDetailsArgs,
  });

  log.info({ id: category.id }, "Categoría creada");
  return category;
};

export const findAll = async (
  filter: CategoryFilter,
): Promise<CategoryDetails[]> => {
  log.info({ filter }, "Buscando categorías");

  const { size = 10, page = 0, status = "ENABLE" } = filter;

  const categories = await prisma.category.findMany({
    where: { status },
    skip: page * size,
    take: size,
    ...categoryDetailsArgs,
  });

  log.info({ count: categories.length }, "Categorías encontradas");
  return categories;
};

export const deactivateById = async (id: string): Promise<void> => {
  log.info({ id }, "Desactivando categoría");

  await prisma.category.update({
    where: { id },
    data: { status: STATUS.DISABLE },
  });

  log.info({ id }, "Categoría desactivada");
};

export const update = async (
  id: string,
  request: UpdateCategoryRequest,
): Promise<CategoryDetails> => {
  log.info({ id }, "Actualizando categoría");

  const data: Prisma.CategoryUpdateInput = {};

  if (request.name !== undefined) data.name = request.name;
  if (request.description !== undefined) data.description = request.description;

  const category = await prisma.category.update({
    where: { id },
    data,
    ...categoryDetailsArgs,
  });

  log.info({ id }, "Categoría actualizada");
  return category;
};
