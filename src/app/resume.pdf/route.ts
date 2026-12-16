import { get } from "@vercel/blob"
import { connection } from "next/server"

export async function GET(): Promise<Response> {
  await connection()

  const token = process.env.VERCEL_BLOB_TOKEN

  if (!token) {
    return new Response(null, { status: 503 })
  }

  const resume = await get("resume.pdf", {
    access: "private",
    token,
    useCache: false
  })

  if (resume?.statusCode !== 200) {
    return new Response(null, { status: 404 })
  }

  return new Response(resume.stream, {
    headers: {
      "Cache-Control": "private, no-store",
      "Content-Disposition": 'inline; filename="resume.pdf"',
      "Content-Type": "application/pdf",
      "X-Robots-Tag": "noindex"
    }
  })
}
