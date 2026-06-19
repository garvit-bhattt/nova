import express from 'express'
import { loginUser } from '../controllers/authController.js'
import { body } from 'express-validator'

const router = express.Router()

router.post(
  '/login',
  [
    body('username').notEmpty().withMessage('Username is required'),
    body('password').exists().withMessage('Password is required'),
  ],
  loginUser,
)

export default router
