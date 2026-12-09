import { auth } from "@clerk/nextjs/server"
import Browserbase, { APIError } from "@browserbasehq/sdk"
import * as Sentry from "@sentry/nextjs"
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
  const { sessionId } = await params

  if (!has({ plan: "pro" })) {
    Sentry.logger.warn("Session replay forbidden for non-pro org", {
      sessionId,
      orgId,
    })
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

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

    Sentry.logger.info(Sentry.logger.fmt`Served session replay ${sessionId}`, {
      sessionId,
      orgId,
      pageId: firstPage.pageId,
    })

    return new NextResponse(m3u8, {
      status: 200,
      headers: {
        "Content-Type": "application/vnd.apple.mpegurl",
        "Cache-Control": "no-store",
      },
    })
  } catch (error) {
    if (error instanceof APIError) {
      const status = error.status ?? 502
      if (status !== 404 && status !== 409 && status !== 425) {
        Sentry.logger.warn(
          Sentry.logger.fmt`Browserbase replay API error for ${sessionId}`,
          { sessionId, orgId, status }
        )
      }
      return NextResponse.json({ error: error.message }, { status })
    }

    Sentry.logger.error("Failed to retrieve session replay", {
      sessionId,
      orgId,
    })

    return NextResponse.json(
      { error: "Failed to retrieve session replay" },
      { status: 500 }
    )
  }
}
