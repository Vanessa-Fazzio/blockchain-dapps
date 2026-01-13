'use client'
import { motion } from 'framer-motion'

const stats = [
  { label: "Total Value Locked", value: "$2.1B+", icon: "💰" },
  { label: "Node Operators", value: "3,200+", icon: "👥" },
  { label: "Validators", value: "18,500+", icon: "✅" },
  { label: "rETH Supply", value: "580K+", icon: "🪙" }
]

export default function Stats() {
  return (
    <section id="security" className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Trusted by <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">Thousands</span>
          </h2>
          <p className="text-xl text-gray-300">
            Join the largest decentralized staking protocol on Ethereum
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}