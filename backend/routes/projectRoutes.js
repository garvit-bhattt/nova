import express from 'express'
import {
  getProjects,
  createProject,
  deleteProject,
} from '../controllers/projectController.js'
import { protect } from '../middleware/authMiddleware.js'
import { body } from 'express-validator'

const router = express.Router()

router
  .route('/')
  .get(getProjects)
  .post(
    protect,
    [
      body('title').notEmpty().withMessage('Title is required'),
      body('category').notEmpty().withMessage('Category is required'),
      body('imageUrl').notEmpty().withMessage('Image URL is required'),
    ],
    createProject,
  )

router.route('/:id').delete(protect, deleteProject)

export default router
