import { notFound } from "next/navigation"

export const dynamic = "force-dynamic"

export default async function CategoryArchivePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  // Categories are now rendered client-side via CategoryView
  notFound()
}

