'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  ThemeProvider,
  createTheme,
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Avatar,
  CircularProgress,
  Snackbar,
  Alert,
  Menu,
  MenuItem,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import { apiRequest } from '@/utils/api'

import Sidebar from '@/components/admin/Sidebar'
import KPICard from '@/components/admin/KPICard'
import RecentContacts from '@/components/admin/RecentContacts'
import RecentProjects from '@/components/admin/RecentProjects'
import SubmissionsView from '@/components/admin/SubmissionsView'
import PortfolioView from '@/components/admin/PortfolioView'

const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2563EB',
    },
    background: {
      default: '#F9FAFB',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#111827',
      secondary: '#4B5563',
    },
  },
  typography: {
    fontFamily: 'var(--font-inter), sans-serif',
    h1: { fontFamily: 'var(--font-outfit), sans-serif' },
    h2: { fontFamily: 'var(--font-outfit), sans-serif' },
    h3: { fontFamily: 'var(--font-outfit), sans-serif' },
    h4: { fontFamily: 'var(--font-outfit), sans-serif' },
    h5: { fontFamily: 'var(--font-outfit), sans-serif' },
    h6: { fontFamily: 'var(--font-outfit), sans-serif' },
  },
})

export default function AdminDashboard() {
  const [activeView, setActiveView] = useState('dashboard')
  const [projects, setProjects] = useState([])
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [adminUser, setAdminUser] = useState('Admin')

  const [anchorEl, setAnchorEl] = useState(null)
  const [toast, setToast] = useState({
    open: false,
    severity: 'success',
    message: '',
  })
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    if (!token) {
      router.push('/admin/login')
      return
    }

    const username = localStorage.getItem('admin_username')
    if (username) {
      setAdminUser(username)
    }

    const loadDashboardData = async () => {
      try {
        const [projData, contData] = await Promise.all([
          apiRequest('/api/projects'),
          apiRequest('/api/contacts'),
        ])

        setProjects(projData)
        setContacts(contData)
        setLoading(false)
      } catch (err) {
        console.error(err)
        setToast({
          open: true,
          severity: 'error',
          message: 'Failed to load dashboard data. Session might be expired.',
        })
        localStorage.removeItem('admin_token')
        router.push('/admin/login')
      }
    }

    loadDashboardData()
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_username')
    router.push('/admin/login')
  }

  const handleAddProject = async (projectData) => {
    const response = await apiRequest('/api/projects', {
      method: 'POST',
      body: JSON.stringify(projectData),
    })
    setProjects([response, ...projects])
    setToast({
      open: true,
      severity: 'success',
      message: 'Project published successfully!',
    })
  }

  const handleDeleteProject = async (id) => {
    try {
      await apiRequest(`/api/projects/${id}`, {
        method: 'DELETE',
      })
      setProjects(projects.filter((p) => p.id !== id))
      setToast({
        open: true,
        severity: 'success',
        message: 'Project deleted successfully!',
      })
    } catch (err) {
      console.error(err)
      setToast({
        open: true,
        severity: 'error',
        message: 'Failed to delete project.',
      })
    }
  }

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: '#F9FAFB',
        }}
      >
        <CircularProgress size={50} />
      </Box>
    )
  }

  return (
    <ThemeProvider theme={lightTheme}>
      <Box sx={{ display: 'flex', bgcolor: '#F9FAFB', minHeight: '100vh' }}>
        <Sidebar
          activeView={activeView}
          onViewChange={setActiveView}
          onLogout={handleLogout}
        />

        <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          <Box
            sx={{
              height: 70,
              bgcolor: '#FFFFFF',
              borderBottom: '1px solid #E5E7EB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              px: 4,
            }}
          >
            <IconButton edge="start" color="inherit">
              <MenuIcon />
            </IconButton>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography
                variant="body2"
                sx={{ color: '#374151', fontWeight: 600 }}
              >
                {adminUser}
              </Typography>
              <IconButton
                onClick={(e) => setAnchorEl(e.currentTarget)}
                size="small"
                sx={{ p: 0 }}
              >
                <Avatar
                  sx={{
                    width: 32,
                    height: 32,
                    bgcolor: '#2563EB',
                    fontSize: '0.85rem',
                  }}
                >
                  {adminUser.substring(0, 2).toUpperCase()}
                </Avatar>
                <KeyboardArrowDownIcon
                  sx={{ fontSize: '1.1rem', color: '#6B7280', ml: 0.5 }}
                />
              </IconButton>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              >
                <MenuItem onClick={handleLogout} sx={{ fontSize: '0.9rem' }}>
                  Logout
                </MenuItem>
              </Menu>
            </Box>
          </Box>

          <Box sx={{ flexGrow: 1, p: 4, overflowY: 'auto' }}>
            <Container maxWidth="xl" disableGutters>
              {activeView === 'dashboard' && (
                <Box>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 800,
                      color: '#111827',
                      mb: 4,
                      fontSize: '1.75rem',
                    }}
                  >
                    Dashboard
                  </Typography>

                  <Grid container spacing={3} sx={{ mb: 4 }}>
                    <Grid item xs={12} md={6}>
                      <KPICard
                        title="Total Contacts"
                        count={contacts.length}
                        description="All time submissions"
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <KPICard
                        title="Total Projects"
                        count={projects.length}
                        description="Portfolio projects"
                      />
                    </Grid>
                  </Grid>

                  <Grid container spacing={3} sx={{ mb: 4 }}>
                    <Grid item xs={12} lg={6}>
                      <RecentContacts
                        contacts={contacts}
                        onViewAll={() => setActiveView('contacts')}
                      />
                    </Grid>
                    <Grid item xs={12} lg={6}>
                      <RecentProjects
                        projects={projects}
                        onViewAll={() => setActiveView('portfolio')}
                      />
                    </Grid>
                  </Grid>
                </Box>
              )}

              {activeView === 'contacts' && (
                <SubmissionsView contacts={contacts} />
              )}
              {activeView === 'portfolio' && (
                <PortfolioView
                  projects={projects}
                  onAddProject={handleAddProject}
                  onDeleteProject={handleDeleteProject}
                />
              )}
            </Container>
          </Box>
        </Box>

        <Snackbar
          open={toast.open}
          autoHideDuration={4000}
          onClose={() => setToast({ ...toast, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert
            onClose={() => setToast({ ...toast, open: false })}
            severity={toast.severity}
            variant="filled"
            sx={{ width: '100%', borderRadius: 2 }}
          >
            {toast.message}
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  )
}
