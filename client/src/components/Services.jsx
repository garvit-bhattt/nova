'use client'

import { useEffect, useState } from 'react'
import {
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  Box,
} from '@mui/material'
import DesignServicesIcon from '@mui/icons-material/DesignServices'
import CodeIcon from '@mui/icons-material/Code'
import LayersIcon from '@mui/icons-material/Layers'
import { apiRequest } from '@/utils/api'

const getServiceIcon = (name) => {
  const norm = name.toLowerCase()
  if (norm.includes('design') || norm.includes('ui')) {
    return <DesignServicesIcon sx={{ fontSize: '2rem', color: '#2563EB' }} />
  }
  if (
    norm.includes('development') ||
    norm.includes('code') ||
    norm.includes('front')
  ) {
    return <CodeIcon sx={{ fontSize: '2rem', color: '#2563EB' }} />
  }
  return <LayersIcon sx={{ fontSize: '2rem', color: '#2563EB' }} />
}

export default function Services() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await apiRequest('/api/services')
        setServices(data)
        setLoading(false)
      } catch (err) {
        console.error(err)
        setError('Failed to load services.')
        setLoading(false)
      }
    }
    fetchServices()
  }, [])

  if (loading) return null

  return (
    <Box
      id="services"
      component="section"
      sx={{
        py: { xs: 10, md: 14 },
        bgcolor: '#F9FAFB',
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
            Our Services
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: '#4B5563',
              maxWidth: 600,
              mx: 'auto',
              fontSize: '1.05rem',
            }}
          >
            We deliver top-quality digital agency solutions to help your
            business scale.
          </Typography>
        </Box>

        {error ? (
          <Box sx={{ textAlign: 'center', color: 'error.main', py: 4 }}>
            <Typography>{error}</Typography>
          </Box>
        ) : (
          <Grid container spacing={4} justifyContent="center">
            {services.map((service) => (
              <Grid
                item
                xs={12}
                sm={8}
                md={4}
                key={service.id}
                sx={{ display: 'flex', justifyContent: 'center' }}
              >
                <Card
                  elevation={0}
                  sx={{
                    width: '100%',
                    maxWidth: 400,
                    height: '100%',
                    p: 4,
                    border: '1px solid #E5E7EB',
                    borderRadius: '8px',
                    bgcolor: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                    '&:hover': {
                      borderColor: '#9CA3AF',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.05)',
                    },
                  }}
                >
                  <CardContent
                    sx={{
                      p: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                    }}
                  >
                    <Box
                      sx={{
                        width: 50,
                        height: 50,
                        borderRadius: '8px',
                        bgcolor: '#EFF6FF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 3,
                      }}
                    >
                      {getServiceIcon(service.title)}
                    </Box>

                    <Typography
                      variant="h5"
                      sx={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: '#111827',
                        mb: 2,
                      }}
                    >
                      {service.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: '#4B5563',
                        lineHeight: 1.6,
                      }}
                    >
                      {service.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  )
}
