import { auth, clerkClient } from "@clerk/nextjs/server"
import * as Sentry from "@sentry/nextjs"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const { userId, orgId } = await auth()

  if (!userId || !orgId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const body = (await request.json()) as { userIds?: unknown }
  if (
    !Array.isArray(body.userIds) ||
    !body.userIds.every((id): id is string => typeof id === "string")
  ) {
    Sentry.logger.warn("Liveblocks users invalid payload", { userId, orgId })
    return NextResponse.json(
      { error: "Invalid userIds payload" },
      { status: 400 }
    )
  }

  const { userIds } = body
  if (userIds.length === 0) {
    return NextResponse.json([])
  }

  const client = await clerkClient()
  const { data: users } = await client.users.getUserList({
    userId: userIds,
    limit: userIds.length,
  })

  const userMap = new Map(
    users.map((user) => [
      user.id,
      {
        name:
          user.fullName ??
          user.firstName ??
          user.emailAddresses[0]?.emailAddress ??
          "Anonymous",
        avatar: user.imageUrl,
      },
    ])
  )

  return NextResponse.json(userIds.map((id) => userMap.get(id) ?? null))
}
