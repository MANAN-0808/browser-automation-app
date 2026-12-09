import { auth } from "@clerk/nextjs/server"
import Browserbase, { APIError } from "@browserbasehq/sdk"
import { NextResponse } from "next/server"

const bb = new Browserbase({
  apiKey: process.env.BROWSERBASE_API_KEY!,
})

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  const { orgId, has } = await auth()
  if (!orgId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  if (!has({ plan: "pro" })) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const { sessionId } = await params

  try {
    const meta = await bb.sessions.replays.retrieve(sessionId)
    const firstPage = meta.pages[0]

    if (!firstPage) {
      return NextResponse.json(
        { error: "Recording not ready" },
        { status: 404 }
      )
    }

    const playlist = await bb.sessions.replays.retrievePage(
      sessionId,
      firstPage.pageId
    )
    const m3u8 = await playlist.text()

    return new NextResponse(m3u8, {
      status: 200,
      headers: {
        "Content-Type": "application/vnd.apple.mpegurl",
        "Cache-Control": "no-store",
      },
    })
  } catch (error) {
    if (error instanceof APIError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status ?? 502 }
      )
    }

    return NextResponse.json(
      { error: "Failed to retrieve session replay" },
      { status: 500 }
    )
  }
}
