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
