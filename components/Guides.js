'use client'
import { motion } from 'framer-motion'
import { trackEvent } from '../utils/telegram'

const guides = [
  {
    title: "Getting Started",
    description: "Learn the basics of running a Rocket Pool node and staking ETH",
    icon: "📚",
    link: "#"
  },
  {
    title: "Node Setup",
    description: "Step-by-step guide to setting up your Ethereum validator node",
    icon: "⚙️", 
    link: "#"
  },
  {
    title: "Rewards Guide",
    description: "Understand how rewards work and maximize your earnings",
    icon: "💰",
    link: "#"
  },
  {
    title: "Troubleshooting",
    description: "Common issues and solutions for node operators",
    icon: "🔧",
    link: "#"
  }
]

export default function Guides() {
  const handleGuideClick = (guide) => {
    trackEvent('Guide Click', { guide: guide.title, section: 'Guides' })
  }

  return (
    <section id="guides" className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Documentation & <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">Guides</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Everything you need to know about running nodes and staking with Rocket Pool
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {guides.map((guide, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              onClick={() => handleGuideClick(guide)}
              className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 hover:border-orange-500/50 transition-all duration-300 hover:scale-105 cursor-pointer"
            >
              <div className="text-3xl mb-4">{guide.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-white">{guide.title}</h3>
              <p className="text-gray-400 text-sm">{guide.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}