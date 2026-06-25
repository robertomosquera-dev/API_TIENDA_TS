import {
  UpdateProductRequest,
  CreateProductRequest,
} from "./product.schemes.js";
import {
  ProductDetails,
  ProductWithCategories,
  productDetailsArgs,
  productWithCategoriesAndImgArgs,
  ProductFilter,
} from "./product.type.js";
import { STATUS } from "../../type/status.js";
import { prisma } from "../../config/prisma.js";
import { log } from "../../config/logger.config.js";
import { Prisma } from "../../generated/prisma/client.js";

import { StorageService } from "../../shared/storage/storage.service.js";

const storage = new StorageService();

export const create = async (
  request: CreateProductRequest,
  files?: Express.Multer.File[],
): Promise<ProductWithCategories> => {
  log.info({ categoriesId: request.categoriesId }, "Creando producto");

  const count = await prisma.category.count({
    where: {
      id: {
        in: request.categoriesId,
      },
      status: STATUS.ENABLE,
    },
  });

  if (count !== request.categoriesId.length) {
    throw new Error("No se encontraron todas las categorías");
  }

  const paths = files?.length ? await storage.uploadFiles(files) : [];

  const { categoriesId, ...productData } = request;

  const product = await prisma.product.create({
    data: {
      ...productData,

      description: productData.description ?? null,

      images: {
        createMany: {
          data: paths.map((path) => ({
            path,
          })),
        },
      },
      categories: {
        connect: categoriesId.map((id) => ({
          id,
        })),
      },
    },
    ...productWithCategoriesAndImgArgs,
  });
  log.info({ id: product.id }, "Producto creado");


  
  return product;
};

export const findById = async (id: string): Promise<ProductWithCategories> => {
  log.info({ id }, "Buscando producto por id");

  if (!id) {
    log.warn("findById llamado sin id");
    throw new Error("El id no puede ser null");
  }

  const product = await prisma.product.findUnique({
    where: { id },
    ...productWithCategoriesAndImgArgs,
  });

  if (!product) {
    log.warn({ id }, "Producto no encontrado");
    throw new Error("No se encontró el producto");
  }

  return product;
};

export const deleteById = async (id: string): Promise<void> => {
  log.info({ id }, "Desactivando producto");

  if (!id) {
    log.warn("deleteById llamado sin id");
    throw new Error("El id no puede ser null");
  }

  if (!prisma.product.count({ where: { id } })) {
    log.warn({ id }, "Producto no encontrado para desactivar");
    throw new Error("No se encontró el producto");
  }

  await prisma.product.update({
    where: { id },
    data: { status: STATUS.DISABLE },
  });

  log.info({ id }, "Producto desactivado");
};

export const update = async (
  id: string,
  request: UpdateProductRequest,
): Promise<ProductWithCategories> => {
  log.info({ id }, "Actualizando producto");

  if (!id) {
    log.warn("update llamado sin id");
    throw new Error("El id no puede ser null");
  }

  const exists = await prisma.product.count({ where: { id } });

  if (exists === 0) {
    log.warn({ id }, "Producto no encontrado para actualizar");
    throw new Error("No se encontró el producto");
  }

  const data: Prisma.ProductUpdateInput = {};

  if (request.name !== undefined) data.name = request.name;
  if (request.sku !== undefined) data.sku = request.sku;
  if (request.description !== undefined) data.description = request.description;
  if (request.price !== undefined) data.price = request.price;
  if (request.stock !== undefined) data.stock = request.stock;
  if (request.categoriesId !== undefined) {
    data.categories = {
      set: request.categoriesId.map((id) => ({ id })),
    };
  }

  const product = await prisma.product.update({
    where: { id },
    data,
    ...productWithCategoriesAndImgArgs,
  });

  log.info({ id }, "Producto actualizado");
  return product;
};

export const findAll = async (
  filter: ProductFilter,
): Promise<ProductDetails[]> => {
  log.info({ filter }, "Buscando productos");

  const {
    page = 0,
    size = 10,
    status = STATUS.ENABLE,
    name,
    minPrice = 0,
    maxPrice = 500,
    categoriesId,
  } = filter;

  const products = await prisma.product.findMany({
    where: {
      status,
      ...(name ? { name: { contains: name, mode: "insensitive" } } : {}),
      ...(categoriesId?.length
        ? { categories: { some: { id: { in: categoriesId } } } }
        : {}),
      price: { gte: minPrice, lte: maxPrice },
    },
    skip: page * size,
    take: size,
    ...productDetailsArgs,
  });

  log.info({ count: products.length }, "Productos encontrados");
  return products;
};
