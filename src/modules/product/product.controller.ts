import {
  create,
  deleteById,
  findAll,
  findById,
  update
} from "./product.service.js";

import {
  CreateProductSchema,
  ProductFilterSchema,
  ProductIdParamSchema,
  UpdateProductSchema
} from "./product.schemes.js";

import { NextFunction, Request, Response } from "express";

export const EPCreate = async (req: Request, res: Response, next: NextFunction) => {  
  try {
    const data = CreateProductSchema.parse(req.body);

    const files = req.files as Express.Multer.File[];    
    
    const responseData = await create(data,files);
    
    res.send(responseData);
  } catch (error) {
    next(error);
  }
};

export const EPDelete = async (req: Request, res: Response, next: NextFunction) => {  
  try {
    const { id } = ProductIdParamSchema.parse(req.params);
    await deleteById(id);
    res.status(204).send({ message: "se borro exitosamente el producto" });
  } catch (error) {
    next(error);
  }
};

export const EPFindById = async (req: Request, res: Response, next: NextFunction) => {  
  try {
    const { id } = ProductIdParamSchema.parse(req.params);
    const data = await findById(id);
    res.send(data);
  } catch (error) {
    next(error);
  }
};

export const EPFindAll = async (req: Request, res: Response, next: NextFunction) => {  
  try {
    const filter = ProductFilterSchema.parse(req.query);
    const data = await findAll(filter);
    res.send(data);
  } catch (error) {
    next(error);
  }
};

export const EPUpdate = async (req: Request, res: Response, next: NextFunction) => {  
  try {
    const { id } = ProductIdParamSchema.parse(req.params);
    const data = UpdateProductSchema.parse(req.body);
    const responseData = await update(id, data);
    res.send(responseData);
  } catch (error) {
    next(error);
  }
};