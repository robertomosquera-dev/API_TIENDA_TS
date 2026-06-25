import { Request, Response } from 'express'
import { login, registerUser } from './auth.service.js'
import { LoginScheme } from './auth.scheme.js';
import { CreateUserSchema} from '../user/user.schemes.js';

export const loginController = async (req: Request, res: Response) => {
  try {
    const token = await login(LoginScheme.parse(req.body))
    return res.status(200).json({ token })
  } catch (error) {
    return res.status(401).json({ message: 'Credenciales inválidas' })
  }
}

export const registerController = async (req: Request, res: Response) => {
  try {
    const user = await registerUser(CreateUserSchema.parse(req.body))
    return res.status(201).json({ user })
  } catch (error) {
    console.error(error) // ← agrega esto
    return res.status(400).json({ message: 'Error al registrar usuario' })
  }
}