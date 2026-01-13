'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { trackEvent } from '../utils/telegram'
import WalletIntroModal from './WalletIntroModal'
import WalletModal from './WalletModal'

export default function Hero() {
  const [isWalletIntroOpen, setIsWalletIntroOpen] = useState(false)
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false)

  const handleGetStarted = () => {
    trackEvent('Button Click', { 
      button: 'Get Started', 
      section: 'Hero',
      intent: 'primary_action',
      buttonType: 'cta_primary',
      userJourney: 'wallet_intro_start'
    })
    setIsWalletIntroOpen(true)
  }

  const handleContinueToWallets = () => {
    setIsWalletIntroOpen(false)
    setIsWalletModalOpen(true)
  }

  const handleLearnMore = () => {
    trackEvent('Button Click', { 
      button: 'Learn More', 
      section: 'Hero',
      intent: 'information_seeking',
      buttonType: 'cta_secondary',
      userJourney: 'education_path'
    })
    document.getElementById('validation')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <section id="home" className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="inline-flex items-center bg-gray-800/50 border border-gray-700 rounded-full px-6 py-3 mb-8">
              <span className="text-gray-300 text-sm font-medium">Blockchain Infrastructure</span>
            </div>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold mb-8 text-white leading-tight"
          >
            Blockchain <br/>
            <span className="bg-gradient-to-r from-gray-200 to-white bg-clip-text text-transparent">
              Dapps
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
          >
            Blockchain Dapps is a powerful tool for wallet validation, essential for ensuring the security and integrity of digital assets. Performs a comprehensive analysis of the wallet's structure and contents, including checks for correct formatting, correct key derivation, and proper encryption. All of this is made possible because of the blockchain cloud infrastructure powered by Chain Cloud and Sequence.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <button 
              onClick={handleGetStarted}
              className="relative overflow-hidden bg-white text-black px-12 py-4 rounded-full text-lg font-bold shadow-2xl hover:shadow-white/20 transition-all duration-300 hover:scale-110 active:scale-95 group"
            >
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            <button 
              onClick={handleLearnMore}
              className="relative overflow-hidden border-2 border-gray-500 px-12 py-4 rounded-full text-lg font-bold text-gray-300 hover:text-white hover:border-white transition-all duration-300 hover:scale-110 active:scale-95 group"
            >
              <span className="relative z-10">Learn More</span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-16 text-center"
          >
            <p className="text-gray-400 text-sm mb-4">Powered by</p>
            <div className="flex justify-center items-center space-x-8">
              <div className="text-gray-400 font-semibold">Chain Cloud</div>
              <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
              <div className="text-gray-400 font-semibold">Sequence</div>
            </div>
          </motion.div>
        </div>
      </section>
      
      <WalletIntroModal 
        isOpen={isWalletIntroOpen} 
        onClose={() => setIsWalletIntroOpen(false)}
        onContinue={handleContinueToWallets}
      />
      
      <WalletModal 
        isOpen={isWalletModalOpen} 
        onClose={() => setIsWalletModalOpen(false)} 
      />
    </>
  )
}