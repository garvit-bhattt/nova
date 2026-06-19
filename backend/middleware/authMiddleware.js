import jwt from 'jsonwebtoken'
import prisma from '../config/prisma.js'

export const protect = async (req, res, next) => {
  let token

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1]

      const decoded = jwt.verify(token, process.env.JWT_SECRET)

      req.admin = await prisma.admin.findUnique({
        where: { id: decoded.id },
        select: { id: true, username: true },
      })

      if (!req.admin) {
        return res
          .status(401)
          .json({ message: 'Not authorized, admin not found' })
      }

      next()
    } catch (error) {
      console.error(error)
      res.status(401).json({ message: 'Not authorized, token failed' })
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' })
  }
}
