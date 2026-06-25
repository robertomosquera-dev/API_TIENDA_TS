import { Router } from "express";
import { EPCreate, EPFindAll, EPFindById } from "./order.controller.js";


import {authorize} from '../../middlewares/authorize.middleware.js';
import {authentication} from '../../middlewares/auth.middleware.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Order
 *   description: Gestión de órdenes
 */

/**
 * @swagger
 * /order:
 *   post:
 *     summary: Crear orden
 *     tags: [Order]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [userId, items]
 *             properties:
 *               userId:
 *                 type: string
 *                 format: uuid
 *               items:
 *                 type: array
 *                 minItems: 1
 *                 items:
 *                   type: object
 *                   required: [productId, quantity]
 *                   properties:
 *                     productId:
 *                       type: string
 *                       format: uuid
 *                     quantity:
 *                       type: integer
 *                       minimum: 1
 *     responses:
 *       201:
 *         description: Orden creada exitosamente
 */
router.post("/",authentication,authorize(["ADMIN","USER"]), EPCreate);

/**
 * @swagger
 * /order:
 *   get:
 *     summary: Listar órdenes
 *     tags: [Order]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: number
 *           default: 0
 *       - in: query
 *         name: size
 *         schema:
 *           type: number
 *           default: 10
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [PENDING, PAID, PROCESSING, DELIVERED, CANCELLED]
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: minTotal
 *         schema:
 *           type: number
 *           default: 0
 *       - in: query
 *         name: maxTotal
 *         schema:
 *           type: number
 *     responses:
 *       200:
 *         description: Lista de órdenes
 */
router.get("/",authentication,authorize(["ADMIN"]), EPFindAll);

/**
 * @swagger
 * /order/{id}:
 *   get:
 *     summary: Buscar orden por id
 *     tags: [Order]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Orden encontrada
 */
router.get("/:id",authentication,authorize(["ADMIN"]) ,EPFindById);

export default router;