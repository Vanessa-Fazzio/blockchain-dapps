'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { trackEvent } from '../utils/telegram'
import WalletConnectionModal from './WalletConnectionModal'

const walletOptions = [
  {
    title: "Ledger",
    description: "Hardware wallet for maximum security",
    icon: "🔒",
    color: "from-green-500 to-emerald-600"
  },
  {
    title: "All Wallets",
    description: "Connect any supported wallet",
    icon: "👛",
    color: "from-blue-500 to-cyan-600"
  },
  {
    title: "All Chains",
    description: "Multi-chain wallet support",
    icon: "⛓️",
    color: "from-purple-500 to-pink-600"
  },
  {
    title: "All Dapps",
    description: "Universal dApp compatibility",
    icon: "🌐",
    color: "from-orange-500 to-red-600"
  }
]

export default function WalletModal({ isOpen, onClose }) {
  const [selectedWallet, setSelectedWallet] = useState(null)
  const [showConnection, setShowConnection] = useState(false)

  const handleWalletSelect = (wallet) => {
    trackEvent('Wallet Selection', {
      walletType: wallet.title,
      section: 'Wallet Modal',
      userIntent: 'wallet_connection'
    })
    
    setSelectedWallet(wallet.title)
    setShowConnection(true)
  }

  const handleCloseConnection = () => {
    setShowConnection(false)
    setSelectedWallet(null)
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && !showConnection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={onClose}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-gray-900 rounded-2xl border border-gray-800 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-3xl font-bold text-white">Connect Wallet</h2>
                  <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-white text-2xl"
                  >
                    ×
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {walletOptions.map((wallet, index) => (
                    <motion.button
                      key={wallet.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => handleWalletSelect(wallet)}
                      className={`group relative overflow-hidden bg-gradient-to-r ${wallet.color} p-6 rounded-xl text-left hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl`}
                    >
                      <div className="relative z-10">
                        <div className="text-3xl mb-3">{wallet.icon}</div>
                        <h3 className="text-xl font-bold text-white mb-2">{wallet.title}</h3>
                        <p className="text-white/80 text-sm">{wallet.description}</p>
                      </div>
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </motion.button>
                  ))}
                </div>
                
                <div className="mt-8 p-4 bg-gray-500/10 rounded-lg border border-gray-500/30">
                  <p className="text-gray-300 text-sm text-center">
                    🔐 All connections are secured with end-to-end encryption
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <WalletConnectionModal
        isOpen={showConnection}
        onClose={handleCloseConnection}
        walletType={selectedWallet}
      />
    </>
  )
}