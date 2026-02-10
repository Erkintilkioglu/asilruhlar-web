import { Pool } from 'pg'

const connectionString = process.env.DATABASE_URL || ''

let pool: Pool | null = null

function getPool() {
  if (!pool) {
    if (!connectionString) {
      // During build time, pool may not be initialized
      return null
    }
    pool = new Pool({ connectionString })
  }
  return pool
}

export async function query(text: string, params?: any[]) {
  const currentPool = getPool()
  if (!currentPool) {
    // During build time or when DATABASE_URL is missing, return empty result
    if (process.env.NODE_ENV === 'production' && !process.env.DATABASE_URL) {
      throw new Error('Missing DATABASE_URL environment variable')
    }
    return { rows: [], rowCount: 0 }
  }
  const res = await currentPool.query(text, params)
  return res
}
