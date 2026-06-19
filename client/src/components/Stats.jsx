'use client'

import { useEffect, useState } from 'react'
import { Container, Grid, Typography, Card, Box } from '@mui/material'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'
import PublicIcon from '@mui/icons-material/Public'
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty'
import { apiRequest } from '@/utils/api'

export default function Stats() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await apiRequest('/api/stats')
        setStats(data)
        setLoading(false)
      } catch (err) {
        console.error(err)
        setError('Failed to load statistics.')
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) return null

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: '#F9FAFB',
        borderBottom: '1px solid #E5E7EB',
      }}
    >
      <Container maxWidth="lg">
        {error ? (
          <Box sx={{ textAlign: 'center', color: 'error.main', py: 2 }}>
            <Typography>{error}</Typography>
          </Box>
        ) : (
          <Grid container spacing={4} justifyContent="center">
            <Grid
              item
              xs={12}
              sm={8}
              md={4}
              sx={{ display: 'flex', justifyContent: 'center' }}
            >
              <Card
                elevation={0}
                sx={{
                  width: '100%',
                  maxWidth: 400,
                  p: 4,
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  bgcolor: '#FFFFFF',
                }}
              >
                <EmojiEventsIcon
                  sx={{ fontSize: '2.2rem', color: '#2563EB', mb: 2 }}
                />
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 800,
                    color: '#111827',
                    mb: 1,
                    fontSize: { xs: '2rem', md: '2.5rem' },
                  }}
                >
                  {stats?.projectsCompleted}+
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontWeight: 600 }}
                >
                  Projects Completed
                </Typography>
              </Card>
            </Grid>

            <Grid
              item
              xs={12}
              sm={8}
              md={4}
              sx={{ display: 'flex', justifyContent: 'center' }}
            >
              <Card
                elevation={0}
                sx={{
                  width: '100%',
                  maxWidth: 400,
                  p: 4,
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  bgcolor: '#FFFFFF',
                }}
              >
                <PublicIcon
                  sx={{ fontSize: '2.2rem', color: '#2563EB', mb: 2 }}
                />
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 800,
                    color: '#111827',
                    mb: 1,
                    fontSize: { xs: '2rem', md: '2.5rem' },
                  }}
                >
                  {stats?.clientsWorldwide}+
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontWeight: 600 }}
                >
                  Clients Worldwide
                </Typography>
              </Card>
            </Grid>

            <Grid
              item
              xs={12}
              sm={8}
              md={4}
              sx={{ display: 'flex', justifyContent: 'center' }}
            >
              <Card
                elevation={0}
                sx={{
                  width: '100%',
                  maxWidth: 400,
                  p: 4,
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  bgcolor: '#FFFFFF',
                }}
              >
                <HourglassEmptyIcon
                  sx={{ fontSize: '2.2rem', color: '#2563EB', mb: 2 }}
                />
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 800,
                    color: '#111827',
                    mb: 1,
                    fontSize: { xs: '2rem', md: '2.5rem' },
                  }}
                >
                  {stats?.yearsExperience} Years
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontWeight: 600 }}
                >
                  Experience
                </Typography>
              </Card>
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  )
}
