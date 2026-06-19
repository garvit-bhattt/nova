'use client'

import {
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material'

export default function SubmissionsView({ contacts }) {
  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr)
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return dateStr
    }
  }

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: 800, color: '#111827', mb: 1, fontSize: '1.75rem' }}
        >
          Inquiries & Submissions
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Review all active project inquiries submitted by landing page
          visitors.
        </Typography>
      </Box>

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
            <Table sx={{ minWidth: 650 }}>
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
                  <TableCell>Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Message</TableCell>
                  <TableCell align="right">Received Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {contacts.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      align="center"
                      sx={{ py: 6, color: '#9CA3AF' }}
                    >
                      No contact requests submitted yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  contacts.map((contact) => (
                    <TableRow
                      key={contact.id}
                      sx={{
                        '& td': { borderBottom: '1px solid #F3F4F6', py: 2.5 },
                      }}
                    >
                      <TableCell sx={{ fontWeight: 600, color: '#111827' }}>
                        {contact.name}
                      </TableCell>
                      <TableCell sx={{ color: '#374151' }}>
                        {contact.email}
                      </TableCell>
                      <TableCell
                        sx={{
                          color: '#4B5563',
                          maxWidth: 300,
                          wordWrap: 'break-word',
                        }}
                      >
                        {contact.message}
                      </TableCell>
                      <TableCell
                        align="right"
                        sx={{ color: '#9CA3AF', whiteSpace: 'nowrap' }}
                      >
                        {formatDate(contact.createdAt)}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  )
}
