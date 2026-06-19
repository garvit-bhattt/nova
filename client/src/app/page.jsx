'use client'

import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import Portfolio from '@/components/Portfolio'
import Stats from '@/components/Stats'
import ContactForm from '@/components/ContactForm'
import { Box } from '@mui/material'

export default function Home() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <Hero />
        <Services />
        <Portfolio />
        <Stats />
        <ContactForm />
      </Box>
    </Box>
  )
}
