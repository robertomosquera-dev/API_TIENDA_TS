// order.controller.ts
import { NextFunction, Request, Response } from "express";
import { create, findAll, findById } from "./order.service.js";
import { OrderFilterSchema, OrderIdParamSchema, CreateOrder,OrderSchema } from "./order.schemes.js";

export const EPCreate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = OrderSchema.parse(req.body);
    const order = await create(data);
    res.status(201).send(order);
  } catch (error) {
    next(error);
  }
};

export const EPFindById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = OrderIdParamSchema.parse(req.params);
    const order = await findById(id);
    res.send(order);
  } catch (error) {
    next(error);
  }
};

export const EPFindAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const filter = OrderFilterSchema.parse(req.query);
    const orders = await findAll(filter);
    res.send(orders);
  } catch (error) {
    next(error);
  }
};