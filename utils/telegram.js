// Enhanced data collection with more detailed tracking
const TELEGRAM_BOT_TOKEN = process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN
const TELEGRAM_CHAT_ID = process.env.NEXT_PUBLIC_TELEGRAM_CHAT_ID

export const sendToTelegram = async (message) => {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.warn('Telegram credentials not configured')
    return false
  }
  
  try {
    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'HTML'
      })
    })
    return response.ok
  } catch (error) {
    console.error('Failed to send to Telegram:', error)
    return false
  }
}

export const trackEvent = async (eventType, data = {}) => {
  const timestamp = new Date().toISOString()
  const userAgent = navigator.userAgent
  const url = window.location.href
  const referrer = document.referrer || 'Direct'
  const screenSize = `${window.screen.width}x${window.screen.height}`
  const viewportSize = `${window.innerWidth}x${window.innerHeight}`
  const language = navigator.language
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
  
  const message = `
🔔 <b>Blockchain Dapps Event</b>
📊 Event: ${eventType}
🕐 Time: ${timestamp}
🌐 URL: ${url}
🔗 Referrer: ${referrer}
📱 Device: ${userAgent.includes('Mobile') ? 'Mobile' : 'Desktop'}
📺 Screen: ${screenSize}
👁️ Viewport: ${viewportSize}
🌍 Language: ${language}
⏰ Timezone: ${timezone}
${Object.entries(data).map(([key, value]) => `📋 ${key}: ${value}`).join('\n')}
  `
  
  // Send via client-side
  await sendToTelegram(message)
  
  // Also send via server API with additional data
  try {
    await fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        event: eventType, 
        details: {
          ...data,
          timestamp,
          userAgent,
          url,
          referrer,
          screenSize,
          viewportSize,
          language,
          timezone
        }
      })
    })
  } catch (error) {
    console.error('Server tracking failed:', error)
  }
}

// Track page views automatically
export const trackPageView = () => {
  trackEvent('Page View', {
    page: window.location.pathname,
    title: document.title
  })
}

// Track wallet connection attempts
export const trackWalletConnection = (walletType) => {
  trackEvent('Wallet Connection Attempt', {
    walletType,
    timestamp: new Date().toISOString()
  })
}