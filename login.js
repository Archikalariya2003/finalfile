import clientPromise from '../../../../lib/mongodb'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { serialize } from 'cookie'

export default async function handler(req, res){
  if (req.method !== 'POST') return res.status(405).end()
  const { email, password } = req.body
  const client = await clientPromise
  const db = client.db()
  const users = db.collection('users')

  const user = await users.findOne({ email })
  if (!user) return res.status(401).json({error:'invalid'})
  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return res.status(401).json({error:'invalid'})

  const token = jwt.sign({ sub: user._id.toString(), email: user.email, isAdmin: !!user.isAdmin }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '7d' })

  res.setHeader('Set-Cookie', serialize('token', token, { httpOnly: true, path: '/', maxAge: 60*60*24*7 }))
  res.json({ ok: true })
}
