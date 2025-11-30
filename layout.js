import './globals.css'
import { AppProvider } from '../context/AppContext'

export const metadata = {
  title: 'DRAVEN AI - Quantum-Powered Automation',
  description: 'Next-generation AI automation platform with quantum computing capabilities',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  )
}