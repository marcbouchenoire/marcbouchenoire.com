"use cache"

import { cacheLife } from "next/cache"

const NPM_API = "https://api.npmjs.org"

/**
 * Get a package's npm downloads over the last 30 available days.
 */
export async function getMonthlyDownloads(
  packageName: string
): Promise<number | undefined> {
  try {
    const result = await fetch(
      `${NPM_API}/downloads/point/last-month/${packageName}`,
      { signal: AbortSignal.timeout(5000) }
    )
    if (!result.ok) {
      throw new Error(
        `Could not fetch downloads for ${packageName} (${result.status})`
      )
    }

    const { downloads }: { downloads: number } = await result.json()
    if (!Number.isSafeInteger(downloads) || downloads < 0) {
      throw new Error(`Invalid download count for ${packageName}`)
    }

    cacheLife("days")
    return downloads
  } catch (error) {
    console.error(error)
    cacheLife("minutes")
    return undefined
  }
}
