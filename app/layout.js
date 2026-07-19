import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import AuthModal from '../components/AuthModal'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata = {
  title: 'ScopeLocker // Anti-Scope Creep System',
  description: 'Seal project briefs and lock agreements onchain on Monad.',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable}`} suppressHydrationWarning>
      <body className="bg-black text-white font-sans min-h-screen flex flex-col justify-between p-4 md:p-8" suppressHydrationWarning>
        <AuthProvider>
          <Navbar />
          <AuthModal />
          <main className="max-w-7xl mx-auto w-full flex-grow">
            {children}
          </main>
          <footer className="max-w-7xl mx-auto w-full text-center mt-12 pt-6 border-t border-white/20 select-none">
            <p className="text-lg font-semibold text-white tracking-wide">
              Built by <a href="https://x.com/RealOwaisCode" target="_blank" rel="noopener noreferrer" className="text-yellow-400 underline hover:text-yellow-300 font-bold">Owais🌕</a>
            </p>
          </footer>
        </AuthProvider>
      </body>
    </html>
  )
}
