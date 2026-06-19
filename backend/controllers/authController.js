import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import prisma from '../config/prisma.js'
import { validationResult } from 'express-validator'

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  })
}

export const loginUser = async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() })
  }

  const { username, password } = req.body

  try {
    const admin = await prisma.admin.findUnique({
      where: { username },
    })

    if (admin && (await bcrypt.compare(password, admin.passwordHash))) {
      res.json({
        id: admin.id,
        username: admin.username,
        token: generateToken(admin.id),
      })
    } else {
      res.status(401).json({ message: 'Invalid username or password' })
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}
