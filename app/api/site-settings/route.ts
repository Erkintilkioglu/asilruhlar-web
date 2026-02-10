import { NextRequest, NextResponse } from "next/server"

export const dynamic = "force-dynamic"

import { query } from "@/lib/db"

export async function GET(req: NextRequest) {
  try {
    // try site_settings
    const res = await query(`SELECT * FROM site_settings LIMIT 1`)
    if (res.rows && res.rows.length > 0) return NextResponse.json(res.rows[0])

    // fallback to settings
    const res2 = await query(`SELECT * FROM settings LIMIT 1`)
    if (res2.rows && res2.rows.length > 0) return NextResponse.json(res2.rows[0])

    return NextResponse.json(null)
  } catch (err) {
    console.error("site-settings fetch error:", err)
    return NextResponse.json({ error: "DB error" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const {
      maintenance_mode = false,
      hero_title = null,
      hero_description = null,
      hero_image_url = null,
      hero_button_text = null,
      meta_description = null,
    } = body

    // upsert single-row site_settings (id fixed)
    const upsert = `UPDATE site_settings SET maintenance_mode=$1, hero_title=$2, hero_description=$3, hero_image_url=$4, hero_button_text=$5, updated_at=NOW()`
    await query(upsert, [maintenance_mode, hero_title, hero_description, hero_image_url, hero_button_text])

    // optional meta table fallback
    if (meta_description !== null) {
      // if table "settings" exists, update or insert
      try {
        await query(`INSERT INTO settings (meta_description) VALUES ($1) ON CONFLICT DO UPDATE SET meta_description = $1`, [meta_description])
      } catch (e) {
        // ignore if settings table not present
      }
    }

    const res = await query(`SELECT * FROM site_settings LIMIT 1`)
    return NextResponse.json(res.rows?.[0] ?? null)
  } catch (err) {
    console.error("site-settings update error:", err)
    return NextResponse.json({ error: "DB error" }, { status: 500 })
  }
}
