'use client'
import { trackEvent } from '../utils/telegram'

const footerLinks = {
  'Protocol': ['Whitepaper', 'Audits', 'Bug Bounty', 'Governance'],
  'Developers': ['Documentation', 'GitHub', 'API Reference', 'Smart Contracts'],
  'Community': ['Discord', 'Twitter', 'Reddit', 'Telegram'],
  'Support': ['Help Center', 'Contact', 'Status Page', 'FAQ']
}

export default function Footer() {
  const handleLinkClick = (category, link) => {
    trackEvent('Footer Link Click', { category, link, section: 'Footer' })
  }

  return (
    <footer className="bg-black border-t border-gray-800 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-500 rounded-lg"></div>
              <span className="text-xl font-bold text-white">Smartnode</span>
            </div>
            <p className="text-gray-400 text-sm">
              Decentralized Ethereum staking protocol built for everyone.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => handleLinkClick(category, link)}
                      className="text-gray-400 hover:text-orange-400 transition-colors text-sm"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm">
            © 2024 Smartnode. All rights reserved.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button 
              onClick={() => handleLinkClick('Legal', 'Privacy Policy')}
              className="text-gray-400 hover:text-orange-400 transition-colors text-sm"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => handleLinkClick('Legal', 'Terms of Service')}
              className="text-gray-400 hover:text-orange-400 transition-colors text-sm"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}