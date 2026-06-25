import {
  EPCreate,
  EPDelete,
  EPUpdate,
  EPFindAll,
  EPFindById
} from "./product.controller.js";

import multer from "multer";

import { Router } from "express";


import {authorize} from '../../middlewares/authorize.middleware.js';
import {authentication} from '../../middlewares/auth.middleware.js';

const router = Router();

const upload = multer({
  storage: multer.memoryStorage()
});

/**
 * @swagger
 * tags:
 *   name: Product
 *   description: Gestión de productos
 */

/**
 * @swagger
 * /product:
 *   post:
 *     summary: Crear producto
 *     tags: [Product]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - sku
 *               - price
 *               - stock
 *               - categoriesId
 *             properties:
 *
 *               name:
 *                 type: string
 *                 maxLength: 100
 *
 *               description:
 *                 type: string
 *
 *               sku:
 *                 type: string
 *
 *               price:
 *                 type: number
 *
 *               stock:
 *                 type: integer
 *
 *               categoriesId:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: uuid
 *
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *
 *     responses:
 *       200:
 *         description: Producto creado exitosamente
 */
router.post(
  "/",
  authentication,
  authorize(["ADMIN"]),
  upload.array("images", 5),
  EPCreate
);

/**
 * @swagger
 * /product:
 *   get:
 *     summary: Listar productos
 *     tags: [Product]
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
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *       - in: query
 *         name: minPrice
 *         schema:
 *           type: number
 *           default: 0
 *       - in: query
 *         name: maxPrice
 *         schema:
 *           type: number
 *           default: 500
 *       - in: query
 *         name: categoriesId
 *         schema:
 *           type: array
 *           items:
 *             type: string
 *             format: uuid
 *     responses:
 *       200:
 *         description: Lista de productos
 */
router.get("/",authentication,authorize(["USER","ADMIN"]), EPFindAll);

/**
 * @swagger
 * /product/{id}:
 *   get:
 *     summary: Buscar producto por id
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Producto encontrado
 */
router.get("/:id", authentication,authorize(["ADMIN","USER"]),EPFindById);

/**
 * @swagger
 * /product/{id}:
 *   patch:
 *     summary: Actualizar producto
 *     tags: [Product]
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
 *               sku:
 *                 type: string
 *                 maxLength: 50
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *               categoriesId:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: uuid
 *     responses:
 *       200:
 *         description: Producto actualizado exitosamente
 */
router.patch("/:id", authentication,authorize(["ADMIN"]),EPUpdate);

/**
 * @swagger
 * /product/{id}:
 *   delete:
 *     summary: Desactivar producto
 *     tags: [Product]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       204:
 *         description: Producto desactivado exitosamente
 */
router.delete("/:id", authentication,authorize(["ADMIN"]),EPDelete);

export default router;