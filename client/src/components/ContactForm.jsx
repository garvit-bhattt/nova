'use client'

import { useState } from 'react'
import {
  Container,
  Grid,
  Typography,
  Box,
  TextField,
  Button,
  Card,
  CircularProgress,
} from '@mui/material'
import SendIcon from '@mui/icons-material/Send'
import MailOutlineIcon from '@mui/icons-material/MailOutlined'
import RoomIcon from '@mui/icons-material/Room'
import PhoneIcon from '@mui/icons-material/Phone'
import { apiRequest } from '@/utils/api'

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const tempErrors = {}
    if (!formData.name.trim()) tempErrors.name = 'Name is required.'

    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required.'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address.'
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Message is required.'
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters long.'
    }

    setErrors(tempErrors)
    return Object.keys(tempErrors).length === 0
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    try {
      await apiRequest('/api/contact', {
        method: 'POST',
        body: JSON.stringify(formData),
      })

      setFormData({ name: '', email: '', message: '' })
      setSubmitted(true)
    } catch (err) {
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Box
      id="contact"
      component="section"
      sx={{
        py: { xs: 10, md: 14 },
        bgcolor: '#FFFFFF',
      }}
    >
      <Container maxWidth="md">
        <Grid container spacing={4} justifyContent="center">
          <Grid
            item
            xs={12}
            sm={10}
            md={8}
            sx={{ display: 'flex', justifyContent: 'center' }}
          >
            <Card
              elevation={0}
              sx={{
                width: '100%',
                p: { xs: 4, md: 5 },
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                bgcolor: '#F9FAFB',
              }}
            >
              <Box
                sx={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <Typography
                  variant="caption"
                  sx={{
                    color: '#2563EB',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    display: 'block',
                    mb: 1.5,
                  }}
                >
                  Get In Touch
                </Typography>
                <Typography
                  variant="h2"
                  sx={{
                    fontSize: { xs: '2rem', md: '2.5rem' },
                    fontWeight: 800,
                    color: '#111827',
                    mb: 3,
                  }}
                >
                  Start a Project
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 5, lineHeight: 1.6, maxWidth: 450, mx: 'auto' }}
                >
                  Have an idea or a product you want to build? Reach out and our
                  product design experts will assist you in mapping it out.
                </Typography>

                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 3.5,
                    width: '100%',
                    maxWidth: 320,
                    mx: 'auto',
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      textAlign: 'left',
                    }}
                  >
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: '6px',
                        background: '#EFF6FF',
                        color: '#2563EB',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <MailOutlineIcon />
                    </Box>
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block' }}
                      >
                        Email Us
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 600, color: '#111827' }}
                      >
                        hello@novastudio.agency
                      </Typography>
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      textAlign: 'left',
                    }}
                  >
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: '6px',
                        background: '#EFF6FF',
                        color: '#2563EB',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <PhoneIcon />
                    </Box>
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block' }}
                      >
                        Call Us
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 600, color: '#111827' }}
                      >
                        +1 (555) 019-2834
                      </Typography>
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      textAlign: 'left',
                    }}
                  >
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: '6px',
                        background: '#EFF6FF',
                        color: '#2563EB',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <RoomIcon />
                    </Box>
                    <Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block' }}
                      >
                        Our HQ
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ fontWeight: 600, color: '#111827' }}
                      >
                        80 Tech Plaza, San Francisco, CA
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Card>
          </Grid>

          <Grid
            item
            xs={12}
            sm={10}
            md={8}
            sx={{ display: 'flex', justifyContent: 'center' }}
          >
            <Card
              elevation={0}
              sx={{
                width: '100%',
                p: { xs: 4, md: 5 },
                display: 'flex',
                flexDirection: 'column',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontSize: { xs: '1.75rem', md: '2.2rem' },
                  fontWeight: 800,
                  color: '#111827',
                  textAlign: 'center',
                  mb: 4,
                }}
              >
                Send Inquiry
              </Typography>
              <Box component="form" onSubmit={handleSubmit} noValidate>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      error={!!errors.name}
                      helperText={errors.name}
                      variant="outlined"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      type="email"
                      label="Email Address"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      error={!!errors.email}
                      helperText={errors.email}
                      variant="outlined"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      multiline
                      rows={5}
                      label="Your Message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      error={!!errors.message}
                      helperText={errors.message}
                      variant="outlined"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      fullWidth
                      type="submit"
                      variant="contained"
                      color={submitted ? 'success' : 'primary'}
                      disabled={submitting || submitted}
                      endIcon={!submitting && !submitted && <SendIcon />}
                      sx={{ py: 1.6, fontSize: '0.95rem' }}
                    >
                      {submitting ? (
                        <CircularProgress
                          size={24}
                          sx={{ color: 'primary.contrastText' }}
                        />
                      ) : submitted ? (
                        'Enquiry Sent'
                      ) : (
                        'Send Inquiry'
                      )}
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}
