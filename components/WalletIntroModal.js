'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { trackEvent } from '../utils/telegram'

const walletFeatures = [
  {
    title: "One login for all of web3",
    description: "Log in to any app by connecting your wallet. Say goodbye to countless passwords!",
    icon: "🔐"
  },
  {
    title: "A home for your digital assets",
    description: "A wallet lets you store, send and receive digital assets like cryptocurrencies and NFTs.",
    icon: "🏠"
  },
  {
    title: "Your gateway to a new web",
    description: "With your wallet, you can explore and interact with DeFi, NFTs, DAOs, and much more.",
    icon: "🌐"
  }
]

export default function WalletIntroModal({ isOpen, onClose, onContinue }) {
  const handleContinue = () => {
    trackEvent('Wallet Intro Continue', {
      section: 'Wallet Intro Modal',
      userIntent: 'proceed_to_wallet_selection'
    })
    onContinue()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-gray-900 rounded-2xl border border-gray-800 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-4xl font-bold text-white">What is a wallet?</h2>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-8 mb-12">
                {walletFeatures.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2 }}
                    className="flex items-start space-x-6"
                  >
                    <div className="text-4xl flex-shrink-0">{feature.icon}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                      <p className="text-gray-300 text-lg leading-relaxed">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleContinue}
                  className="bg-white text-black px-12 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  Get Started
                </button>
                <button
                  onClick={onClose}
                  className="border-2 border-gray-500 text-gray-300 px-12 py-4 rounded-full text-lg font-bold hover:border-white hover:text-white transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  Maybe Later
                </button>
              </div>
              
              <div className="mt-8 text-center">
                <p className="text-gray-400 text-sm">
                  🔒 Your wallet, your keys, your crypto
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}