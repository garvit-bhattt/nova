'use client'

import {
  Box,
  Typography,
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import MailIcon from '@mui/icons-material/Mail'
import WorkIcon from '@mui/icons-material/Work'
import ExitToAppIcon from '@mui/icons-material/ExitToApp'

const menuItems = [
  { label: 'Dashboard', value: 'dashboard', icon: DashboardIcon },
  { label: 'Contacts', value: 'contacts', icon: MailIcon },
  { label: 'Portfolio', value: 'portfolio', icon: WorkIcon },
]

export default function Sidebar({ activeView, onViewChange, onLogout }) {
  return (
    <Box
      sx={{
        width: 260,
        height: '100vh',
        bgcolor: '#FFFFFF',
        borderRight: '1px solid #E5E7EB',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        p: 3,
        position: 'sticky',
        top: 0,
      }}
    >
      <Box>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 800,
            fontSize: '1.3rem',
            color: '#111827',
            mb: 4,
            pl: 1.5,
          }}
        >
          Nova Studio
        </Typography>

        <List sx={{ p: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
          {menuItems.map((item) => {
            const IconComponent = item.icon
            const isActive = activeView === item.value
            return (
              <ListItem key={item.value} disablePadding>
                <ListItemButton
                  onClick={() => onViewChange(item.value)}
                  sx={{
                    borderRadius: '8px',
                    py: 1.5,
                    px: 2,
                    bgcolor: isActive ? '#F3F4F6' : 'transparent',
                    color: isActive ? '#111827' : '#4B5563',
                    '&:hover': {
                      bgcolor: '#F3F4F6',
                      color: '#111827',
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 40,
                      color: isActive ? '#111827' : '#9CA3AF',
                    }}
                  >
                    <IconComponent />
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: '0.95rem',
                      fontWeight: isActive ? 600 : 500,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            )
          })}
        </List>
      </Box>

      <Button
        fullWidth
        onClick={onLogout}
        startIcon={<ExitToAppIcon />}
        sx={{
          py: 1.5,
          color: '#4B5563',
          borderColor: '#E5E7EB',
          justifyContent: 'flex-start',
          pl: 2,
          fontWeight: 500,
          fontSize: '0.95rem',
          '&:hover': {
            bgcolor: '#FEE2E2',
            color: '#DC2626',
          },
        }}
      >
        Logout
      </Button>
    </Box>
  )
}
