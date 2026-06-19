'use client'

import { useEffect, useState } from 'react'
import {
  Container,
  Grid,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Box,
  Button,
} from '@mui/material'
import { apiRequest } from '@/utils/api'

export default function Portfolio() {
  const [projects, setProjects] = useState([])
  const [filteredProjects, setFilteredProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeFilter, setActiveFilter] = useState('All')

  const categories = ['All', 'Web Design', 'Front-End Development', 'Branding']

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await apiRequest('/api/projects')
        setProjects(data)
        setFilteredProjects(data)
        setLoading(false)
      } catch (err) {
        console.error(err)
        setError('Failed to load portfolio projects.')
        setLoading(false)
      }
    }
    fetchProjects()
  }, [])

  const handleFilterClick = (category) => {
    setActiveFilter(category)
    if (category === 'All') {
      setFilteredProjects(projects)
    } else {
      setFilteredProjects(projects.filter((p) => p.category === category))
    }
  }

  if (loading) return null

  return (
    <Box
      id="portfolio"
      component="section"
      sx={{
        py: { xs: 10, md: 14 },
        bgcolor: '#FFFFFF',
        borderBottom: '1px solid #E5E7EB',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2rem', md: '2.6rem' },
              fontWeight: 800,
              color: '#111827',
              mb: 2,
            }}
          >
            Our Portfolio
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: '#4B5563',
              maxWidth: 600,
              mx: 'auto',
              mb: 4,
              fontSize: '1.05rem',
            }}
          >
            Explore our latest digital projects, user interfaces, and brand
            developments.
          </Typography>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: 1.5,
              mb: 2,
            }}
          >
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={activeFilter === cat ? 'contained' : 'outlined'}
                onClick={() => handleFilterClick(cat)}
                sx={{
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  py: 0.6,
                  px: 2.2,
                  boxShadow: 'none',
                  border: activeFilter === cat ? 'none' : '1px solid #D1D5DB',
                  color: activeFilter === cat ? '#FFFFFF' : '#4B5563',
                  borderColor: '#D1D5DB',
                  backgroundColor: activeFilter === cat ? '#2563EB' : '#FFFFFF',
                  '&:hover': {
                    boxShadow: 'none',
                    borderColor: '#9CA3AF',
                    backgroundColor:
                      activeFilter === cat ? '#1D4ED8' : '#F9FAFB',
                  },
                }}
              >
                {cat}
              </Button>
            ))}
          </Box>
        </Box>

        {error ? (
          <Box sx={{ textAlign: 'center', color: 'error.main', py: 4 }}>
            <Typography>{error}</Typography>
          </Box>
        ) : (
          <Box>
            <Grid container spacing={4} justifyContent="center">
              {filteredProjects.map((project) => (
                <Grid
                  item
                  xs={12}
                  sm={6}
                  md={4}
                  key={project.id}
                  sx={{ display: 'flex', justifyContent: 'center' }}
                >
                  <Card
                    elevation={0}
                    sx={{
                      width: '100%',
                      maxWidth: 400,
                      height: '100%',
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      transition:
                        'border-color 0.2s ease, box-shadow 0.2s ease',
                      '&:hover': {
                        borderColor: '#9CA3AF',
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.05)',
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="220"
                      image={project.imageUrl}
                      alt={project.title}
                      sx={{
                        objectFit: 'cover',
                        borderBottom: '1px solid #E5E7EB',
                        width: '100%',
                      }}
                    />
                    <CardContent
                      sx={{
                        p: 3,
                        flexGrow: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          color: '#2563EB',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          display: 'block',
                          mb: 1,
                        }}
                      >
                        {project.category}
                      </Typography>

                      <Typography
                        variant="h6"
                        sx={{
                          fontSize: '1.15rem',
                          fontWeight: 700,
                          color: '#111827',
                          lineHeight: 1.4,
                        }}
                      >
                        {project.title}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  )
}
