"use cache: remote"

import { defaultPool } from "@next/safe-image-optimization"
import { cacheLife } from "next/cache"

/**
 * Fetch an image and encode it as a base64 data URI when available.
 *
 * @param url - The image's URL.
 * @param [width] - The desired width of the image.
 * @param [height] - The desired height of the image.
 */
export async function encodeImage(
  url: string,
  width?: number,
  height?: number
): Promise<string | undefined> {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) })
    const mime = response.headers.get("content-type")?.split(";")[0].trim()

    if (response.ok && mime && /^image\/[\w.+-]+$/i.test(mime)) {
      const original = Buffer.from(await response.arrayBuffer())

      if (original.length > 0) {
        const thumbnail = await defaultPool()
          .prepare(original)
          .animated("reject")
          .timeoutMs(5000)
          .autoOrient()
          .resize(
            width ? width * 2 : undefined,
            height ? height * 2 : undefined,
            { withoutEnlargement: true }
          )
          .webp({ quality: 75 })
          .toBuffer()
          .catch(() => undefined)

        cacheLife("weeks")

        if (thumbnail && thumbnail.length < original.length) {
          return `data:image/webp;base64,${thumbnail.toString("base64")}`
        }

        return `data:${mime};base64,${original.toString("base64")}`
      }
    }
  } catch (error) {
    console.error(error)
  }

  cacheLife("seconds")
  return undefined
}
