import { auth, currentUser } from "@clerk/nextjs/server"
import * as Sentry from "@sentry/nextjs"

import { liveblocks } from "@/lib/liveblocks"

export async function POST() {
  const { userId, orgId } = await auth()

  if (!userId || !orgId) {
    Sentry.logger.warn("Liveblocks auth unauthorized")
    return new Response("Unauthorized", { status: 401 })
  }

  const user = await currentUser()

  const { status, body } = await liveblocks.identifyUser(
    {
      userId,
      groupIds: [orgId],
      organizationId:orgId,
    },
    {
      userInfo: {
        name:
          user?.fullName ??
          user?.firstName ??
          user?.emailAddresses[0]?.emailAddress ??
          "Anonymous",
        avatar: user?.imageUrl,
      },
    }
  )

  if (status >= 400) {
    Sentry.logger.error("Liveblocks identifyUser failed", {
      userId,
      orgId,
      status,
    })
  }

  return new Response(body, { status })
}
