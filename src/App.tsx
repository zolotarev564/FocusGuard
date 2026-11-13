import { useState, useEffect } from 'react'
import HeroSection from './components/HeroSection'
import FeaturesSection from './components/FeaturesSection'
import DemoSection from './components/DemoSection'
import InstallSection from './components/InstallSection'
import Footer from './components/Footer'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <DemoSection />
      <InstallSection />
      <Footer />
    </div>
  )
}

export default App
