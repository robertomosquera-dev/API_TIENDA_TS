import { Request, Response, NextFunction } from 'express'
import { prisma } from '../config/prisma.js'

type RoleType = 'USER' | 'ADMIN'

export const authorize = (roles: RoleType[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.userId },
        include: { roles: true }
      })
      if (!user) return res.status(401).json({ message: 'Usuario no encontrado' })
      const userRoles = user.roles.map(role => role.name)
      const hasRole = roles.some(role => userRoles.includes(role))
      if (!hasRole) return res.status(403).json({ message: 'No tienes permiso para esto' })
      next()
    } catch (error) {
      return res.status(500).json({ message: 'Error al verificar permisos' })
    }
  }
}