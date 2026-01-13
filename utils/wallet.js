'use client'
import { trackEvent, trackWalletConnection } from './telegram'

export const connectWallet = async () => {
  try {
    // Check if MetaMask is installed
    if (typeof window.ethereum !== 'undefined') {
      trackWalletConnection('MetaMask')
      
      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      })
      
      if (accounts.length > 0) {
        const address = accounts[0]
        
        // Track successful connection
        trackEvent('Wallet Connected', {
          walletType: 'MetaMask',
          address: `${address.slice(0, 6)}...${address.slice(-4)}`,
          success: true
        })
        
        // Show success message
        showWalletModal('Connected', `Wallet: ${address.slice(0, 6)}...${address.slice(-4)}`, 'success')
        
        return { success: true, address }
      }
    } else {
      // MetaMask not installed
      trackEvent('Wallet Connection Failed', {
        reason: 'MetaMask not installed',
        walletType: 'MetaMask'
      })
      
      showWalletModal('MetaMask Required', 'Please install MetaMask to connect your wallet', 'error')
      return { success: false, error: 'MetaMask not installed' }
    }
  } catch (error) {
    trackEvent('Wallet Connection Error', {
      error: error.message,
      walletType: 'MetaMask'
    })
    
    showWalletModal('Connection Failed', error.message, 'error')
    return { success: false, error: error.message }
  }
}

export const showWalletModal = (title, message, type = 'info') => {
  // Create modal
  const modal = document.createElement('div')
  modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50'
  
  const content = document.createElement('div')
  content.className = `bg-gray-900 p-8 rounded-xl border ${type === 'success' ? 'border-green-500' : type === 'error' ? 'border-red-500' : 'border-blue-500'} max-w-md mx-4`
  
  content.innerHTML = `
    <div class="text-center">
      <div class="text-4xl mb-4">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</div>
      <h3 class="text-xl font-bold text-white mb-2">${title}</h3>
      <p class="text-gray-300 mb-6">${message}</p>
      <button class="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 rounded-full text-white font-bold hover:scale-105 transition-transform">
        Close
      </button>
    </div>
  `
  
  modal.appendChild(content)
  document.body.appendChild(modal)
  
  // Close modal on button click or backdrop click
  const closeModal = () => {
    document.body.removeChild(modal)
  }
  
  content.querySelector('button').onclick = closeModal
  modal.onclick = (e) => {
    if (e.target === modal) closeModal()
  }
  
  // Auto close after 3 seconds for success
  if (type === 'success') {
    setTimeout(closeModal, 3000)
  }
}