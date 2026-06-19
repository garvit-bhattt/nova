'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Snackbar,
  Alert,
} from '@mui/material'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import Link from 'next/link'
import { apiRequest } from '@/utils/api'

export default function AdminLogin() {
  const [formData, setFormData] = useState({ username: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [toastOpen, setToastOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    if (token) {
      router.push('/admin/dashboard')
    }
  }, [router])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (error) setError('')
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!formData.username.trim() || !formData.password.trim()) {
      setError('Please fill in all fields.')
      return
    }

    setLoading(true)
    try {
      const data = await apiRequest('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(formData),
      })

      localStorage.setItem('admin_token', data.token)
      localStorage.setItem('admin_username', data.username)

      router.push('/admin/dashboard')
    } catch (err) {
      console.error(err)
      setError(err.message || 'Invalid username or password.')
      setToastOpen(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#F9FAFB',
        py: 6,
      }}
    >
      <Container maxWidth="xs">
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography
            variant="h5"
            component={Link}
            href="/"
            sx={{
              fontWeight: 800,
              letterSpacing: '-0.04em',
              textDecoration: 'none',
              fontSize: '1.6rem',
              color: '#111827',
            }}
          >
            Nova Studio
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Secure Administrator Portal
          </Typography>
        </Box>

        <Card
          sx={{
            borderRadius: 2,
            border: '1px solid #E5E7EB',
            bgcolor: '#FFFFFF',
          }}
          elevation={0}
        >
          <CardContent sx={{ p: 4 }}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                mb: 3,
              }}
            >
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  backgroundColor: '#EFF6FF',
                  color: '#2563EB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 2,
                }}
              >
                <LockOutlinedIcon />
              </Box>
              <Typography
                variant="h5"
                component="h1"
                sx={{ fontWeight: 800, color: '#111827' }}
              >
                Admin Login
              </Typography>
            </Box>

            <Box component="form" onSubmit={handleLogin} noValidate>
              <TextField
                margin="normal"
                required
                fullWidth
                label="Username"
                name="username"
                autoComplete="username"
                autoFocus
                value={formData.username}
                onChange={handleInputChange}
                error={!!error && !formData.username}
                variant="outlined"
                sx={{ mb: 2 }}
              />
              <TextField
                margin="normal"
                required
                fullWidth
                name="password"
                label="Password"
                type="password"
                autoComplete="current-password"
                value={formData.password}
                onChange={handleInputChange}
                error={!!error && !formData.password}
                variant="outlined"
                sx={{ mb: 3 }}
              />

              {error && (
                <Typography
                  variant="body2"
                  color="error"
                  sx={{ mb: 2, textAlign: 'center', fontWeight: 500 }}
                >
                  {error}
                </Typography>
              )}

              <Button
                type="submit"
                fullWidth
                variant="contained"
                color="primary"
                disabled={loading}
                sx={{ py: 1.4, fontSize: '0.95rem' }}
              >
                {loading ? (
                  <CircularProgress
                    size={24}
                    sx={{ color: 'primary.contrastText' }}
                  />
                ) : (
                  'Login'
                )}
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Container>

      <Snackbar
        open={toastOpen}
        autoHideDuration={4000}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setToastOpen(false)}
          severity="error"
          variant="filled"
          sx={{ width: '100%', borderRadius: '8px' }}
        >
          {error || 'Authentication failed.'}
        </Alert>
      </Snackbar>
    </Box>
  )
}
