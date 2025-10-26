import '../styles/globals.css'
import { useState } from 'react'

export default function MyApp({ Component, pageProps }) {
  // simple theme state stored at app-level
  const [theme, setTheme] = useState('light')
  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <div className="max-w-6xl mx-auto p-4">
          <header className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-semibold">MD Portfolio Generator</h1>
            <div className="flex items-center gap-2">
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="rounded border px-2 py-1 bg-gray-50 dark:bg-gray-800"
                aria-label="Theme selector"
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="mint">Mint</option>
              </select>
            </div>
          </header>

          <Component {...pageProps} theme={theme} />
        </div>
      </div>
    </div>
  )
}
