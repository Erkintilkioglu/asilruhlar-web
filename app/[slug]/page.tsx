import { notFound } from "next/navigation"

export const dynamic = "force-dynamic"

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  // Posts are now accessible via /kategori/[slug] route
  notFound()
}


