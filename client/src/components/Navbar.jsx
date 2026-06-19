'use client'

import { useState, useEffect } from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Container,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'

const navItems = [
  { label: 'Services', id: 'services' },
  { label: 'Portfolio', id: 'portfolio' },
  { label: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const handleNavClick = (sectionId) => {
    setMobileOpen(false)
    if (pathname !== '/') {
      router.push(`/#${sectionId}`)
    } else {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const handleCTAClick = () => {
    handleNavClick('contact')
  }

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: '#FFFFFF',
          borderBottom: '1px solid #E5E7EB',
          top: 0,
          zIndex: 1100,
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              height: 70,
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <Typography
              variant="h5"
              noWrap
              component={Link}
              href="/"
              sx={{
                fontWeight: 800,
                letterSpacing: '-0.04em',
                textDecoration: 'none',
                fontSize: '1.4rem',
                color: '#111827',
              }}
            >
              Nova Studio
            </Typography>

            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                gap: 3,
                alignItems: 'center',
              }}
            >
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  sx={{
                    color: '#4B5563',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    '&:hover': {
                      color: '#111827',
                      backgroundColor: 'transparent',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}

              <Button
                component={Link}
                href="/admin/dashboard"
                sx={{
                  color: '#4B5563',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  '&:hover': {
                    color: '#111827',
                    backgroundColor: 'transparent',
                  },
                }}
              >
                Admin
              </Button>

              <Button
                variant="contained"
                color="primary"
                onClick={handleCTAClick}
                sx={{ ml: 1 }}
              >
                Start a Project
              </Button>
            </Box>

            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="end"
              onClick={handleDrawerToggle}
              sx={{ display: { md: 'none' }, color: '#111827' }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        PaperProps={{
          sx: {
            width: 250,
            background: '#FFFFFF',
            p: 3,
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
          <IconButton onClick={handleDrawerToggle} sx={{ color: '#111827' }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <List sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {navItems.map((item) => (
            <ListItem key={item.id} disablePadding>
              <ListItemButton
                onClick={() => handleNavClick(item.id)}
                sx={{
                  borderRadius: 1,
                  color: '#4B5563',
                  '&:hover': {
                    backgroundColor: '#F3F4F6',
                    color: '#111827',
                  },
                }}
              >
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: '1rem',
                    fontWeight: 500,
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}

          <ListItem disablePadding>
            <ListItemButton
              component={Link}
              href="/admin/dashboard"
              onClick={handleDrawerToggle}
              sx={{
                borderRadius: 1,
                color: '#4B5563',
                '&:hover': {
                  backgroundColor: '#F3F4F6',
                  color: '#111827',
                },
              }}
            >
              <ListItemText
                primary="Admin Panel"
                primaryTypographyProps={{
                  fontSize: '1rem',
                  fontWeight: 500,
                }}
              />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding sx={{ mt: 2 }}>
            <Button
              fullWidth
              variant="contained"
              color="primary"
              onClick={handleCTAClick}
            >
              Start a Project
            </Button>
          </ListItem>
        </List>
      </Drawer>
    </>
  )
}
