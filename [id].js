import clientPromise from '../../../../lib/mongodb'
import { ObjectId } from 'mongodb'

export default async function handler(req, res) {
  const client = await clientPromise
  const db = client.db()
  const coll = db.collection('products')
  const { id } = req.query

  if (req.method === 'GET') {
    const p = await coll.findOne({ _id: new ObjectId(id) })
    if (!p) return res.status(404).json({error:'not found'})
    res.json(p)
    return
  }

  // Admin-only operations omitted for brevity
  res.status(405).end()
}
