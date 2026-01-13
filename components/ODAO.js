'use client'
import { motion } from 'framer-motion'
import { trackEvent } from '../utils/telegram'

const odaoMembers = [
  { name: "Validator 1", status: "Active", votes: "127" },
  { name: "Validator 2", status: "Active", votes: "98" },
  { name: "Validator 3", status: "Active", votes: "156" },
  { name: "Validator 4", status: "Active", votes: "203" }
]

export default function ODAO() {
  const handleJoinClick = () => {
    trackEvent('ODAO Join Click', { section: 'ODAO' })
  }

  return (
    <section id="infrastructure" className="py-20 px-4 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Oracle <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">DAO</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            The Oracle DAO (ODAO) is responsible for oracle duties and protocol governance. 
            Trusted members ensure the network runs smoothly and securely.
          </p>
        </motion.div>

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-black/50 p-8 rounded-xl border border-gray-800 max-w-md"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Join the ODAO</h3>
            <div className="space-y-4 mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-gray-300">Minimum 1750 RPL bonded</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-gray-300">Proven track record</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-gray-300">Community nomination</span>
              </div>
            </div>
            <button
              onClick={handleJoinClick}
              className="w-full bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 active:bg-gray-200 transition-all duration-200 transform hover:scale-105 active:scale-95"
            >
              Learn More About ODAO
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}