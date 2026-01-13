'use client'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { trackEvent } from '../utils/telegram'

export default function RewardsCalculator() {
  const [ethAmount, setEthAmount] = useState('')
  const [calculatedRewards, setCalculatedRewards] = useState(null)

  const calculateRewards = () => {
    const amount = parseFloat(ethAmount)
    if (amount > 0) {
      const annualReward = amount * 0.045 // 4.5% APR estimate
      setCalculatedRewards(annualReward)
      trackEvent('Calculator Used', { 
        ethAmount: amount, 
        estimatedRewards: annualReward,
        section: 'Rewards Calculator' 
      })
    }
  }

  return (
    <section id="rewards" className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Rewards <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">Calculator</span>
          </h2>
          <p className="text-xl text-gray-300">
            Estimate your potential staking rewards with Rocket Pool
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-black/50 p-8 rounded-xl border border-gray-800"
        >
          <div className="flex flex-col md:flex-row gap-6 items-end">
            <div className="flex-1">
              <label className="block text-white text-sm font-medium mb-2">
                ETH Amount
              </label>
              <input
                type="number"
                value={ethAmount}
                onChange={(e) => setEthAmount(e.target.value)}
                placeholder="Enter ETH amount"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-orange-500 focus:outline-none"
              />
            </div>
            <button
              onClick={calculateRewards}
              className="bg-orange-500 px-8 py-3 rounded-lg font-semibold hover:bg-orange-600 active:bg-orange-700 transition-all duration-200 text-white transform hover:scale-105 active:scale-95"
            >
              Calculate
            </button>
          </div>

          {calculatedRewards && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-400">
                  ~{calculatedRewards.toFixed(4)} ETH
                </div>
                <div className="text-gray-300 text-sm">
                  Estimated annual rewards (4.5% APR)
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}