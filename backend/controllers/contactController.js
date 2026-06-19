import prisma from '../config/prisma.js'
import { validationResult } from 'express-validator'

export const createContact = async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() })
  }

  const { name, email, message } = req.body

  try {
    const contact = await prisma.contact.create({
      data: {
        name,
        email,
        message,
      },
    })
    res.status(201).json(contact)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}

export const getContacts = async (req, res) => {
  try {
    const contacts = await prisma.contact.findMany({
      orderBy: { createdAt: 'desc' },
    })
    res.json(contacts)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}
