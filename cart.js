import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

export default function CartPage(){
  const [cart, setCart] = useState([])
  const router = useRouter()

  useEffect(()=>{
    setCart(JSON.parse(localStorage.getItem('cart') || '[]'))
  }, [])

  function updateQty(idx, delta){
    const c = [...cart]
    c[idx].quantity = Math.max(1, c[idx].quantity + delta)
    setCart(c)
    localStorage.setItem('cart', JSON.stringify(c))
  }

  const total = cart.reduce((s,p)=> s + p.price * p.quantity, 0)

  async function checkout(){
    // create stripe checkout session on server
    const res = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({items: cart})
    })
    const data = await res.json()
    if (data.url) {
      window.location = data.url
    } else {
      alert('Failed to create checkout session')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
      {cart.length === 0 ? <p>Your cart is empty</p> : (
        <div>
          {cart.map((p, i)=> (
            <div key={p._id} className="bg-white p-3 rounded shadow mb-2 flex justify-between">
              <div>
                <div className="font-semibold">{p.title}</div>
                <div className="text-sm text-gray-600">${p.price} x {p.quantity}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={()=>updateQty(i, -1)} className="px-2">-</button>
                <div>{p.quantity}</div>
                <button onClick={()=>updateQty(i, +1)} className="px-2">+</button>
              </div>
            </div>
          ))}
          <div className="mt-4 font-bold">Total: ${total.toFixed(2)}</div>
          <div className="mt-4">
            <button onClick={checkout} className="bg-green-600 text-white px-4 py-2 rounded">Checkout (Stripe)</button>
          </div>
        </div>
      )}
    </div>
  )
}
