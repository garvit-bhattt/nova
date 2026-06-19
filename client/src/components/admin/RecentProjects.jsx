'use client'

import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'

export default function RecentProjects({ projects, onViewAll }) {
  const formatShortDate = (dateStr) => {
    try {
      const d = new Date(dateStr)
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    } catch {
      return dateStr
    }
  }

  const displayProjects = projects.slice(0, 5)

  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: '#FFFFFF',
        border: '1px solid #E5E7EB',
        borderRadius: '12px',
        height: '100%',
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
          }}
        >
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, color: '#111827', fontSize: '1.1rem' }}
          >
            Recent Projects
          </Typography>
          <Button
            onClick={onViewAll}
            variant="outlined"
            size="small"
            sx={{
              borderColor: '#E5E7EB',
              color: '#374151',
              fontSize: '0.8rem',
              py: 0.5,
              px: 1.5,
              minWidth: 'auto',
              '&:hover': {
                borderColor: '#D1D5DB',
                bgcolor: '#F9FAFB',
              },
            }}
          >
            View All
          </Button>
        </Box>

        <TableContainer>
          <Table sx={{ minWidth: 350 }} size="medium">
            <TableHead>
              <TableRow
                sx={{
                  '& th': {
                    borderBottom: '1px solid #F3F4F6',
                    color: '#6B7280',
                    fontWeight: 600,
                    px: 1,
                    py: 1.5,
                  },
                }}
              >
                <TableCell>Title</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Date Added</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {displayProjects.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={3}
                    align="center"
                    sx={{ color: '#9CA3AF', py: 4, borderBottom: 'none' }}
                  >
                    No projects found
                  </TableCell>
                </TableRow>
              ) : (
                displayProjects.map((project) => (
                  <TableRow
                    key={project.id}
                    sx={{
                      '& td': {
                        borderBottom: '1px solid #F3F4F6',
                        px: 1,
                        py: 1.5,
                        color: '#374151',
                      },
                    }}
                  >
                    <TableCell sx={{ fontWeight: 500 }}>
                      {project.title}
                    </TableCell>
                    <TableCell>{project.category}</TableCell>
                    <TableCell sx={{ whiteSpace: 'nowrap' }}>
                      {formatShortDate(project.createdAt)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  )
}
