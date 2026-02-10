"use server"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import fs from "fs"
import path from "path"
import { randomUUID } from "crypto"
import { query } from "@/lib/db"

export async function createPost(formData: FormData) {
  const rawAction = formData.get("action")
  const status = rawAction === "published" ? "published" : "draft"

  const title = (formData.get("title") as string)?.trim() ?? ""
  const content = (formData.get("content") as string) ?? ""
  const categorySlug = (formData.get("category") as string) ?? ""
  const id = (formData.get("id") as string)?.trim() || null
  const imageFile = formData.get("mainImage") as File | null

  if (!title || !content || !categorySlug) {
    throw new Error("Başlık, kategori ve içerik zorunludur.")
  }

  // handle image upload to public/uploads
  let imageUrl: string | null = null
  if (imageFile && imageFile.size > 0) {
    const uploadsDir = path.join(process.cwd(), "public", "uploads")
    await fs.promises.mkdir(uploadsDir, { recursive: true })
    const filename = `${Date.now()}-${randomUUID()}-${imageFile.name}`
    const buffer = Buffer.from(await imageFile.arrayBuffer())
    const filePath = path.join(uploadsDir, filename)
    await fs.promises.writeFile(filePath, buffer)
    imageUrl = `/uploads/${filename}`
  }

  try {
    if (id) {
      // If no new image uploaded, preserve existing image_url
      if (!imageUrl) {
        const existing = await query(`SELECT image_url FROM posts WHERE id = $1`, [id])
        imageUrl = existing.rows?.[0]?.image_url ?? null
      }
      await query(
        `UPDATE posts SET title=$1, content=$2, category=$3, image_url=$4, status=$5, updated_at=NOW() WHERE id=$6`,
        [title, content, categorySlug, imageUrl, status, id]
      )
    } else {
      await query(
        `INSERT INTO posts (title, content, category, image_url, status, created_at, updated_at) VALUES ($1,$2,$3,$4,$5,NOW(),NOW())`,
        [title, content, categorySlug, imageUrl, status]
      )
    }
  } catch (error) {
    console.error("DB KAYIT HATASI:", error)
    throw new Error("Kayıt işlemi başarısız oldu: " + (error instanceof Error ? error.message : "Bilinmeyen hata"))
  }

  revalidatePath("/", "layout")
  revalidatePath("/admin/dashboard")
  revalidatePath("/admin/drafts")
  revalidatePath("/kategori/[slug]", "page")

  if (status === "published") {
    redirect("/admin/dashboard")
  }
  redirect("/admin/drafts")
}
