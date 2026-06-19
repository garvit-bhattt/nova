import prisma from '../config/prisma.js'

export const getServices = async (req, res) => {
  try {
    const services = await prisma.service.findMany()
    res.json(services)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}
