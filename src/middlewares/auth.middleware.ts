import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import 'dotenv/config'
declare global {
  namespace Express {
    interface Request {
      userId:string
    }
  }
}

interface JwtPayload {
  userId: string
}

export const authentication = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization

  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Necesita enviar el token' })
  }

  const token = authHeader.split(' ')[1]

  if (!token) return res.status(401).json({ message: 'Token requerido' })

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload
    req.userId = payload.userId 
    next() 
  } catch {
    return res.status(401).json({ message: 'Token no válido o expirado' })
  }
}