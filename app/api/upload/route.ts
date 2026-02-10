import fs from "fs"
import path from "path"
import { NextResponse } from "next/server"

export const runtime = "nodejs"

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || ""

    let buffer: Buffer
    let originalName = `upload-${Date.now()}`

    if (contentType.startsWith("multipart/form-data")) {
      const form = await req.formData()
      const file = form.get("file") as any
      if (!file) return new NextResponse("No file provided", { status: 400 })
      originalName = file.name || originalName
      const arrayBuffer = await file.arrayBuffer()
      buffer = Buffer.from(arrayBuffer)
    } else {
      // Expect JSON { name, data } where data is data URL or base64
      const body = await req.json().catch(() => null)
      if (!body || (!body.data && !body.base64))
        return new NextResponse("No file provided", { status: 400 })
      originalName = body.name || originalName
      const dataStr = body.data || body.base64
      const matches = String(dataStr).match(/^data:(.+);base64,(.+)$/)
      if (matches) {
        buffer = Buffer.from(matches[2], "base64")
      } else {
        buffer = Buffer.from(String(dataStr), "base64")
      }
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads")
    await fs.promises.mkdir(uploadsDir, { recursive: true })

    const safeName = `${Date.now()}-${String(originalName).replace(/[^a-zA-Z0-9._-]/g, "-")}`
    const filePath = path.join(uploadsDir, safeName)

    await fs.promises.writeFile(filePath, buffer)

    return NextResponse.json({ url: `/uploads/${safeName}` })
  } catch (err) {
    console.error("Upload error:", err)
    return new NextResponse("Upload failed", { status: 500 })
  }
}
