import './globals.css'

export const metadata = {
  title: 'Blockchain Dapps - Wallet Validation & Security',
  description: 'Powerful tool for wallet validation, ensuring security and integrity of digital assets through comprehensive blockchain analysis.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}