'use client'

import { Container, Typography, Button, Box } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

export default function Hero() {
  const handleCTAClick = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <Box
      sx={{
        bgcolor: '#FFFFFF',
        py: { xs: 12, md: 16 },
        borderBottom: '1px solid #E5E7EB',
      }}
    >
      <Container maxWidth="lg">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.2rem' },
                fontWeight: 800,
                color: '#111827',
                lineHeight: 1.15,
                mb: 3,
              }}
            >
              We Build Web Applications & Digital Experiences
            </Typography>
          </div>

          <div>
            <Typography
              variant="h5"
              sx={{
                fontSize: { xs: '1.1rem', md: '1.3rem' },
                fontWeight: 400,
                color: '#4B5563',
                lineHeight: 1.6,
                mb: 5,
                maxWidth: 650,
              }}
            >
              Nova Studio is a software agency focused on delivering digital
              engineering, custom branding, and responsive web systems.
            </Typography>
          </div>

          <div>
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: 2,
              }}
            >
              <Button
                variant="contained"
                color="primary"
                size="large"
                onClick={handleCTAClick}
                endIcon={<ArrowForwardIcon />}
                sx={{ px: 4, py: 1.6 }}
              >
                Start a Project
              </Button>

              <Button
                variant="outlined"
                size="large"
                onClick={() => {
                  const element = document.getElementById('portfolio')
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' })
                  }
                }}
                sx={{
                  px: 4,
                  py: 1.6,
                  borderColor: '#D1D5DB',
                  color: '#374151',
                  '&:hover': {
                    borderColor: '#9CA3AF',
                    backgroundColor: '#F9FAFB',
                  },
                }}
              >
                View Our Work
              </Button>
            </Box>
          </div>
        </div>
      </Container>
    </Box>
  )
}
