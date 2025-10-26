import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'

export default function Success(){
  const router = useRouter()
  const { session_id } = router.query

  useEffect(()=>{
    // clear cart after success
    localStorage.removeItem('cart')
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold">Thank you — order placed</h1>
      <p className="mt-2">Session: {session_id}</p>
      <p className="mt-2">You can view the order in the admin panel (server-side order creation via webhook not implemented in this simple scaffold).</p>
    </div>
  )
}
