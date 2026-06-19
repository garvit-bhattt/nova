import prisma from '../config/prisma.js'
import { validationResult } from 'express-validator'

export const getProjects = async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
    })
    res.json(projects)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

export const createProject = async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() })
  }

  const { title, category, imageUrl } = req.body

  try {
    const project = await prisma.project.create({
      data: {
        title,
        category,
        imageUrl,
      },
    })
    res.status(201).json(project)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

export const deleteProject = async (req, res) => {
  try {
    const project = await prisma.project.findUnique({
      where: { id: req.params.id },
    })

    if (!project) {
      return res.status(404).json({ message: 'Project not found' })
    }

    await prisma.project.delete({
      where: { id: req.params.id },
    })

    res.json({ message: 'Project removed' })
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}
