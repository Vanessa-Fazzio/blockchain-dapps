'use client'
import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Stats from '../components/Stats'
import Guides from '../components/Guides'
import RewardsCalculator from '../components/RewardsCalculator'
import ODAO from '../components/ODAO'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import LoadingScreen from '../components/LoadingScreen'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  return (
    <main className="min-h-screen bg-black">
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>
      
      {!isLoading && (
        <>
          <Navbar />
          <Hero />
          <Features />
          <Stats />
          <Guides />
          <RewardsCalculator />
          <ODAO />
          <Contact />
          <Footer />
        </>
      )}
    </main>
  )
}