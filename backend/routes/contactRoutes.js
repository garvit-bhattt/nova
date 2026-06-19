import express from 'express'
import { createContact, getContacts } from '../controllers/contactController.js'
import { protect } from '../middleware/authMiddleware.js'
import { body } from 'express-validator'

const router = express.Router()

router
  .route('/')
  .post(
    [
      body('name').notEmpty().withMessage('Name is required'),
      body('email').isEmail().withMessage('Valid email is required'),
      body('message').notEmpty().withMessage('Message is required'),
    ],
    createContact,
  )
  .get(protect, getContacts)

export default router
