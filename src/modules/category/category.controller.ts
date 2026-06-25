import { 
  create,
  deactivateById,
  findAll,
  update
} from "./category.service.js";

import {
  CategoryIdParamSchema,
  CreateCategorySchema,
  UpdateCategorySchema,
  CategoryFilterSchema
} from "./category.schemes.js";

import { CategoryFilter } from './category.type.js';
import { NextFunction, Request, Response } from "express";

export const EPCreate = async (req: Request, res: Response, next: NextFunction) => {  
  try {
    const data = CreateCategorySchema.parse(req.body);
    const responseData = await create(data);
    res.send(responseData);
  } catch (error) {
    next(error);
  }
};

export const EPfindAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data: CategoryFilter = CategoryFilterSchema.parse(req.query);
    const responseData = await findAll(data);
    res.send(responseData);
  } catch (error) {
    next(error);
  }
};

export const EPDelete = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = CategoryIdParamSchema.parse(req.params);
    await deactivateById(id);
    res.status(204).send({"message":"se borro exitosamente la categoria"});
  } catch (error) {
    next(error);
  }
};

export const EPUpdate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = CategoryIdParamSchema.parse(req.params);
    const data = UpdateCategorySchema.parse(req.body);
    const responseData = await update(id, data);
    res.send(responseData);
  } catch (error) {
    next(error);
  }
};