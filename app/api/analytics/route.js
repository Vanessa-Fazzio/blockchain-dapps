import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const data = await request.json()
    
    // Log to server console
    console.log('User Event:', {
      timestamp: new Date().toISOString(),
      ...data
    })
    
    // Send to Telegram
    const telegramResponse = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text: `🔔 Server Event\n📊 ${data.event}\n🕐 ${new Date().toISOString()}\n📋 Data: ${JSON.stringify(data.details)}`,
        parse_mode: 'HTML'
      })
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Analytics error:', error)
    return NextResponse.json({ error: 'Failed to track event' }, { status: 500 })
  }
}