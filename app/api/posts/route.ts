import { NextRequest, NextResponse } from "next/server"

export const dynamic = "force-dynamic"

import { query } from "@/lib/db"

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id")
  const status = req.nextUrl.searchParams.get("status")
  const category = req.nextUrl.searchParams.get("category")

  try {
    if (id) {
      const res = await query(`SELECT id, title, content, category, image_url, created_at FROM posts WHERE id = $1`, [id])
      const row = res.rows[0] ?? null
      return NextResponse.json(row)
    }

    // filter by category if provided
    if (category) {
      const res = await query(`SELECT id, title, content, category, image_url, created_at FROM posts WHERE category = $1 AND status = 'published' ORDER BY created_at DESC`, [category])
      return NextResponse.json(res.rows)
    }

    // list posts; default to published
    if (status) {
      const res = await query(`SELECT id, title, content, category, image_url, created_at FROM posts WHERE status = $1 ORDER BY created_at DESC`, [status])
      return NextResponse.json(res.rows)
    }

    const res = await query(`SELECT id, title, content, category, image_url, created_at FROM posts WHERE status = 'published' ORDER BY created_at DESC`)
    return NextResponse.json(res.rows)
  } catch (err) {
    console.error("DB fetch error:", err)
    return NextResponse.json({ error: "DB error" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id")
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 })
  try {
    await query(`DELETE FROM posts WHERE id = $1`, [id])
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("DB delete error:", err)
    return NextResponse.json({ error: "DB error" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { id, title, content, category, image_url = null, status = 'draft' } = body

    if (!title || !content || !category) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    if (id) {
      // update
      const res = await query(
        `UPDATE posts SET title=$1, content=$2, category=$3, image_url=$4, status=$5, updated_at=NOW() WHERE id=$6 RETURNING *`,
        [title, content, category, image_url, status, id]
      )
      return NextResponse.json(res.rows?.[0] ?? null)
    }

    // insert
    const res = await query(
      `INSERT INTO posts (title, content, category, image_url, status, created_at, updated_at) VALUES ($1,$2,$3,$4,$5,NOW(),NOW()) RETURNING *`,
      [title, content, category, image_url, status]
    )
    return NextResponse.json(res.rows?.[0] ?? null)
  } catch (err) {
    console.error('DB create/update error:', err)
    return NextResponse.json({ error: 'DB error' }, { status: 500 })
  }
}
