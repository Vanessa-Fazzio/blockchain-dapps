'use client'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="support" className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to Start <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">Staking</span>?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of node operators and stakers earning rewards on the Ethereum network.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => window.open('https://docs.rocketpool.net', '_blank')}
              className="bg-orange-500 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-orange-600 active:bg-orange-700 transition-all duration-200 text-white transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-orange-500/25"
            >
              Launch Smartnode
            </button>
            <button 
              onClick={() => window.open('https://docs.rocketpool.net', '_blank')}
              className="border border-gray-600 px-8 py-3 rounded-lg text-lg font-semibold hover:border-orange-400 hover:bg-orange-500/10 active:bg-orange-500/20 transition-all duration-200 text-white transform hover:scale-105 active:scale-95"
            >
              Read Documentation
            </button>
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-400 text-sm mb-4">Supported by</p>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              <div className="text-2xl">🦄</div>
              <div className="text-2xl">🔥</div>
              <div className="text-2xl">⚡</div>
              <div className="text-2xl">🚀</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}