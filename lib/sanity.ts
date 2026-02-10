// Sanity client and utilities removed - using Postgres instead
// This file is deprecated and should not be used

export const client = null as any
export function urlFor(source: any) {
  return { url: () => '', width: () => urlFor(source), height: () => urlFor(source), format: () => urlFor(source) }
}
export async function getSiteSettings() {
  return null
}

