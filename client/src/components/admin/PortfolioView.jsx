'use client'

import { useState } from 'react'
import {
  Card,
  CardContent,
  Typography,
  Box,
  TextField,
  Button,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  CircularProgress,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import AddIcon from '@mui/icons-material/Add'

export default function PortfolioView({
  projects,
  onAddProject,
  onDeleteProject,
}) {
  const [newProject, setNewProject] = useState({
    title: '',
    category: 'Web Design',
    imageUrl: '',
  })
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setNewProject({ ...newProject, [name]: value })
    if (formError) setFormError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!newProject.title.trim() || !newProject.imageUrl.trim()) {
      setFormError('Please fill in all fields.')
      return
    }

    setSubmitting(true)
    try {
      await onAddProject(newProject)
      setNewProject({ title: '', category: 'Web Design', imageUrl: '' })
    } catch (err) {
      console.error(err)
      setFormError('Failed to add project.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 800, color: '#111827', mb: 1, fontSize: '1.75rem' }}
        >
          Portfolio Manager
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Add new digital case studies or remove existing ones from the landing
          page.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} md={4}>
          <Card
            elevation={0}
            sx={{
              bgcolor: '#FFFFFF',
              border: '1px solid #E5E7EB',
              borderRadius: '12px',
              position: 'sticky',
              top: 100,
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: '#111827',
                  mb: 3,
                  fontSize: '1.1rem',
                }}
              >
                Add New Project
              </Typography>

              <Box component="form" onSubmit={handleSubmit} noValidate>
                <Box
                  sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}
                >
                  <TextField
                    fullWidth
                    label="Project Title"
                    name="title"
                    value={newProject.title}
                    onChange={handleInputChange}
                    error={!!formError && !newProject.title}
                    variant="outlined"
                    size="medium"
                  />

                  <FormControl fullWidth>
                    <InputLabel id="category-label">Category</InputLabel>
                    <Select
                      labelId="category-label"
                      name="category"
                      value={newProject.category}
                      onChange={handleInputChange}
                      label="Category"
                    >
                      <MenuItem value="Web Design">Web Design</MenuItem>
                      <MenuItem value="Front-End Development">
                        Front-End Development
                      </MenuItem>
                      <MenuItem value="Branding">Branding</MenuItem>
                    </Select>
                  </FormControl>

                  <TextField
                    fullWidth
                    label="Image URL"
                    name="imageUrl"
                    value={newProject.imageUrl}
                    onChange={handleInputChange}
                    error={!!formError && !newProject.imageUrl}
                    variant="outlined"
                    size="medium"
                  />

                  {formError && (
                    <Typography
                      variant="body2"
                      color="error"
                      sx={{ fontWeight: 500 }}
                    >
                      {formError}
                    </Typography>
                  )}

                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    disabled={submitting}
                    startIcon={!submitting && <AddIcon />}
                    sx={{
                      py: 1.5,
                      fontWeight: 600,
                      boxShadow: 'none',
                      '&:hover': { boxShadow: 'none' },
                    }}
                  >
                    {submitting ? (
                      <CircularProgress
                        size={24}
                        sx={{ color: 'primary.contrastText' }}
                      />
                    ) : (
                      'Publish Project'
                    )}
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={8}>
          <Card
            elevation={0}
            sx={{
              bgcolor: '#FFFFFF',
              border: '1px solid #E5E7EB',
              borderRadius: '12px',
            }}
          >
            <CardContent sx={{ p: 0 }}>
              <TableContainer
                component={Paper}
                elevation={0}
                sx={{ borderRadius: '12px' }}
              >
                <Table sx={{ minWidth: 500 }}>
                  <TableHead>
                    <TableRow
                      sx={{
                        bgcolor: '#F9FAFB',
                        '& th': {
                          borderBottom: '1px solid #E5E7EB',
                          color: '#4B5563',
                          fontWeight: 600,
                          py: 2,
                        },
                      }}
                    >
                      <TableCell>Preview</TableCell>
                      <TableCell>Title</TableCell>
                      <TableCell>Category</TableCell>
                      <TableCell align="right">Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {projects.length === 0 ? (
                      <TableRow>
                        <TableCell
                          colSpan={4}
                          align="center"
                          sx={{ py: 6, color: '#9CA3AF' }}
                        >
                          No projects published yet.
                        </TableCell>
                      </TableRow>
                    ) : (
                      projects.map((project) => (
                        <TableRow
                          key={project.id}
                          sx={{
                            '& td': {
                              borderBottom: '1px solid #F3F4F6',
                              py: 2,
                            },
                          }}
                        >
                          <TableCell>
                            <Box
                              sx={{
                                width: 50,
                                height: 50,
                                borderRadius: '8px',
                                overflow: 'hidden',
                                backgroundColor: '#F3F4F6',
                              }}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={project.imageUrl}
                                alt={project.title}
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                }}
                              />
                            </Box>
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, color: '#111827' }}>
                            {project.title}
                          </TableCell>
                          <TableCell sx={{ color: '#4B5563' }}>
                            {project.category}
                          </TableCell>
                          <TableCell align="right">
                            <IconButton
                              onClick={() => onDeleteProject(project.id)}
                              color="error"
                              sx={{
                                '&:hover': {
                                  bgcolor: '#FEE2E2',
                                },
                              }}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}
