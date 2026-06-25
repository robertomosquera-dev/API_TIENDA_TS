import { Router } from 'express'
import { findAllController, findByIdController, changePasswordController } from './user.controller.js'
import { authentication } from '../../middlewares/auth.middleware.js'

const router = Router()

/**
 * @swagger
 * /user:
 *   get:
 *     summary: Obtener todos los usuarios
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: number
 *         description: Número de página
 *       - in: query
 *         name: size
 *         schema:
 *           type: number
 *         description: Cantidad por página
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [ENABLE, DISABLE]
 *       - in: query
 *         name: lastName
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de usuarios
 *       401:
 *         description: Token requerido
 */
router.get('/', authentication, findAllController)

/**
 * @swagger
 * /user/{id}:
 *   get:
 *     summary: Obtener usuario por ID
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Usuario encontrado
 *       404:
 *         description: Usuario no encontrado
 *       401:
 *         description: Token requerido
 */
router.get('/:id', authentication, findByIdController)

/**
 * @swagger
 * /user/change-password:
 *   patch:
 *     summary: Cambiar contraseña
 *     tags: [User]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [oldPassword, newPassword]
 *             properties:
 *               oldPassword:
 *                 type: string
 *               newPassword:
 *                 type: string
 *                 minLength: 8
 *     responses:
 *       200:
 *         description: Contraseña actualizada
 *       400:
 *         description: Contraseña incorrecta
 *       401:
 *         description: Token requerido
 */
router.patch('/change-password', authentication, changePasswordController)

export default router