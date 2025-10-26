import clientPromise from '../../../../lib/mongodb'
import bcrypt from 'bcryptjs'

export default async function handler(req, res){
  if (req.method !== 'POST') return res.status(405).end()
  const { email, password, isAdmin } = req.body
  const client = await clientPromise
  const db = client.db()
  const users = db.collection('users')

  const existing = await users.findOne({ email })
  if (existing) return res.status(400).json({error:'User exists'})

  const hash = await bcrypt.hash(password, 10)
  const result = await users.insertOne({ email, passwordHash: hash, isAdmin: !!isAdmin })
  res.json({ insertedId: result.insertedId })
}
