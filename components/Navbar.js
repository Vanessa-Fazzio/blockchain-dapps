'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { trackEvent, trackWalletConnection } from '../utils/telegram'
import WalletIntroModal from './WalletIntroModal'
import WalletModal from './WalletModal'

export default function Navbar() {
  const [isWalletIntroOpen, setIsWalletIntroOpen] = useState(false)
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false)

  const handleConnectWallet = async () => {
    trackWalletConnection('All Wallets')
    trackEvent('Button Click', { 
      button: 'Connect Wallet', 
      section: 'Navbar',
      intent: 'wallet_connection',
      buttonStyle: 'primary_cta'
    })
    
    setIsWalletIntroOpen(true)
  }

  const handleContinueToWallets = () => {
    setIsWalletIntroOpen(false)
    setIsWalletModalOpen(true)
  }

  const handleNavClick = (navItem) => {
    trackEvent('Navigation Click', {
      navItem,
      section: 'Navbar',
      type: 'internal_link'
    })
  }

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full bg-black/95 backdrop-blur-md border-b border-gray-800 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-black text-sm font-bold">S</span>
              </div>
              <span className="text-xl font-bold text-white">Smartnode</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#home" onClick={() => handleNavClick('Home')} className="text-gray-300 hover:text-white transition-colors">Home</a>
              <a href="#validation" onClick={() => handleNavClick('Validation')} className="text-gray-300 hover:text-white transition-colors">Validation</a>
              <a href="#security" onClick={() => handleNavClick('Security')} className="text-gray-300 hover:text-white transition-colors">Security</a>
              <a href="#infrastructure" onClick={() => handleNavClick('Infrastructure')} className="text-gray-300 hover:text-white transition-colors">Infrastructure</a>
              <a href="#support" onClick={() => handleNavClick('Support')} className="text-gray-300 hover:text-white transition-colors">Support</a>
            </div>
            
            <button 
              onClick={handleConnectWallet}
              className="relative overflow-hidden bg-white text-black px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-white/20 transition-all duration-300 hover:scale-110 active:scale-95 group"
            >
              <span className="relative z-10">Connect Wallet</span>
              <div className="absolute inset-0 bg-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </motion.nav>
      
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