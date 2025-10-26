import { useEffect, useState } from 'react'

export default function Admin(){
  const [products, setProducts] = useState([])
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [desc, setDesc] = useState('')

  function load(){
    fetch('/api/products').then(r=>r.json()).then(setProducts)
  }

  useEffect(()=>{ load() }, [])

  async function create(){
    await fetch('/api/products', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({title,price:parseFloat(price),description:desc})})
    setTitle(''); setPrice(''); setDesc('')
    load()
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="font-semibold mb-2">Create product</h2>
        <input className="border p-2 w-full mb-2" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input className="border p-2 w-full mb-2" placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} />
        <textarea className="border p-2 w-full mb-2" placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} />
        <button onClick={create} className="bg-blue-600 text-white px-4 py-2 rounded">Create</button>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map(p => (
            <div key={p._id} className="bg-white p-3 rounded shadow">
              <div className="font-semibold">{p.title}</div>
              <div className="text-sm text-gray-600">${p.price}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
