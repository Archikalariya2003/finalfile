import Stripe from 'stripe'
import clientPromise from '../../lib/mongodb'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export default async function handler(req, res){
  if (req.method !== 'POST') return res.status(405).end()
  const { items } = req.body
  if (!items || !Array.isArray(items)) return res.status(400).json({error:'invalid items'})

  const line_items = items.map(i => ({
    price_data: {
      currency: 'usd',
      product_data: { name: i.title },
      unit_amount: Math.round(i.price * 100),
    },
    quantity: i.quantity,
  }))

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items,
    mode: 'payment',
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/cart`,
  })

  res.json({ url: session.url })
}
