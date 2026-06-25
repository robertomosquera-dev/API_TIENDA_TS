import { Request, Response } from 'express'
import { findAll, findById, changePassword } from './user.service.js'
import { ChangePasswordSchema, UserIdParamSchema,UserFilterSchema } from './user.schemes.js'

export const findAllController = async (req: Request, res: Response) => {
  try {
    const filter = UserFilterSchema.parse(req.query)
    const users = await findAll(filter)
    return res.status(200).json({ users })
  } catch (error) {
    return res.status(400).json({ message: 'Filtros inválidos' })
  }
}

export const findByIdController = async (req: Request, res: Response) => {
  try {
    const { id } = UserIdParamSchema.parse(req.params)
    const user = await findById(id)
    return res.status(200).json({ user })
  } catch (error) {
    return res.status(404).json({ message: 'Usuario no encontrado' })
  }
}

export const changePasswordController = async (req: Request, res: Response) => {
  try {
    const userId = req.userId
    const body = ChangePasswordSchema.parse(req.body)
    await changePassword(userId, body)
    return res.status(200).json({ message: 'Contraseña actualizada' })
  } catch (error) {
    return res.status(400).json({ message: 'Error al cambiar contraseña' })
  }
}