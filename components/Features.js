'use client'
import { motion } from 'framer-motion'
import { trackEvent } from '../utils/telegram'

const features = [
  {
    title: "Wallet Validation",
    description: "Comprehensive analysis of wallet structure and contents with advanced security checks.",
    icon: "🔐",
    highlight: "Security First"
  },
  {
    title: "Key Derivation",
    description: "Verify correct key derivation paths and ensure proper cryptographic implementation.",
    icon: "🔑",
    highlight: "Verified Keys"
  },
  {
    title: "Encryption Analysis",
    description: "Advanced encryption validation to protect your digital assets from vulnerabilities.",
    icon: "🛡️",
    highlight: "Protected Assets"
  }
]

export default function Features() {
  const handleFeatureClick = (feature) => {
    trackEvent('Feature Click', { feature: feature.title, section: 'Features' })
  }

  return (
    <section id="validation" className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Advanced <span className="bg-gradient-to-r from-gray-200 to-white bg-clip-text text-transparent">Validation</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our blockchain infrastructure ensures the highest level of security and integrity for your digital assets through comprehensive validation processes.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              onClick={() => handleFeatureClick(feature)}
              className="bg-black/50 p-8 rounded-xl border border-gray-800 hover:border-gray-500 transition-all duration-300 hover:scale-105 cursor-pointer group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
              <div className="inline-block bg-gray-500/20 text-gray-300 text-sm px-3 py-1 rounded-full mb-4">
                {feature.highlight}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-gray-200 transition-colors">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}