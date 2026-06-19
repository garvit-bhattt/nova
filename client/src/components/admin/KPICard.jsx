'use client'

import { Card, CardContent, Typography } from '@mui/material'

export default function KPICard({ title, count, description }) {
  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: '#FFFFFF',
        border: '1px solid #E5E7EB',
        borderRadius: '12px',
        height: '100%',
        p: 1.5,
      }}
    >
      <CardContent>
        <Typography
          variant="body2"
          sx={{
            color: '#4B5563',
            fontWeight: 500,
            fontSize: '0.95rem',
            mb: 2,
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            color: '#111827',
            mb: 1.5,
            fontSize: '2.2rem',
          }}
        >
          {count}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: '#9CA3AF',
            fontSize: '0.85rem',
            fontWeight: 400,
          }}
        >
          {description}
        </Typography>
      </CardContent>
    </Card>
  )
}
