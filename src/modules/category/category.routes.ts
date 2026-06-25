import {
  EPCreate,
  EPDelete,
  EPUpdate,
  EPfindAll
} from "./category.controller.js";

import { Router } from "express";

import {authorize} from '../../middlewares/authorize.middleware.js';
import {authentication} from '../../middlewares/auth.middleware.js';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Category
 *   description: Gestión de categorías
 */

/**
 * @swagger
 * /category:
 *   post:
 *     summary: Crear categoría
 *     tags: [Category]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name:
 *                 type: string
 *                 maxLength: 100
 *               description:
 *                 type: string
 *                 maxLength: 500
 *     responses:
 *       200:
 *         description: Categoría creada exitosamente
 */
router.post("/", authentication,authorize(["ADMIN"]),EPCreate);

/**
 * @swagger
 * /category:
 *   get:
 *     summary: Listar categorías
 *     tags: [Category]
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
 *           enum: [ENABLE, DISABLE]
 *           default: ENABLE
 *     responses:
 *       200:
 *         description: Lista de categorías
 */
router.get("/",authentication,authorize(["ADMIN","USER"]), EPfindAll);

/**
 * @swagger
 * /category/{id}:
 *   patch:
 *     summary: Actualizar categoría
 *     tags: [Category]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 maxLength: 100
 *               description:
 *                 type: string
 *                 maxLength: 500
 *     responses:
 *       200:
 *         description: Categoría actualizada exitosamente
 */
router.patch("/:id", authentication,authorize(["ADMIN","USER"]),EPUpdate);

/**
 * @swagger
 * /category/{id}:
 *   delete:
 *     summary: Desactivar categoría
 *     tags: [Category]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       204:
 *         description: Categoría desactivada exitosamente
 */
router.delete("/:id", authentication,authorize(["ADMIN"]),EPDelete);

export default router;