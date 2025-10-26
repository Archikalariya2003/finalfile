import '../styles/globals.css'
import { useEffect, useState } from 'react'
import Link from 'next/link'

function MyApp({ Component, pageProps }) {
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    setCartCount(cart.reduce((s, p) => s + p.quantity, 0))
  }, [])

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/"><a className="font-bold text-lg">Mini Store</a></Link>
          <nav className="space-x-4">
            <Link href="/cart"><a>Cart ({cartCount})</a></Link>
            <Link href="/admin"><a>Admin</a></Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <Component {...pageProps} />
      </main>
    </div>
  )
}

export default MyApp
