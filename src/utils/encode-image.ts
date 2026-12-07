"use cache"

import { cacheLife } from "next/cache"

/**
 * Fetch an image and encode it as a base64 data URI when available.
 *
 * @param url - The image's URL.
 */
export async function encodeImage(url: string): Promise<string | undefined> {
  try {
    const response = await fetch(url)
    const mime = response.headers.get("content-type")?.split(";")[0].trim()

    if (response.ok && mime && /^image\/[\w.+-]+$/i.test(mime)) {
      const buffer = await response.arrayBuffer()

      if (buffer.byteLength > 0) {
        cacheLife("max")

        return `data:${mime};base64,${Buffer.from(buffer).toString("base64")}`
      }
    }
  } catch (error) {
    console.error(error)
  }

  cacheLife("seconds")

  return undefined
}
