import prisma from '../config/prisma.js'

export const getStats = async (req, res) => {
  try {
    const stats = await prisma.stat.findFirst()
    if (!stats) {
      return res.status(404).json({ message: 'Stats not found' })
    }
    res.json(stats)
  } catch (error) {
    res.status(500).json({ message: 'Server error' })
  }
}
