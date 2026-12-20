import { NextResponse } from "next/server"
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server"

const isPublicRoute = createRouteMatcher([
  "/",
  "/sign-in(.*)",
  "/sign-up(.*)",
  "/landing(.*)",
])

export default clerkMiddleware(async (auth, req) => {
  if (req.nextUrl.pathname === "/landing") {
    return NextResponse.redirect(new URL("/", req.url))
  }

  if (req.nextUrl.pathname === "/") {
    const { userId } = await auth()
    if (!userId) {
      return NextResponse.rewrite(new URL("/landing", req.url))
    }
    return
  }

  if (!isPublicRoute(req)) {
    await auth.protect()
  }
})

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest|mp4|webm)).*)",
    "/(api|trpc)(.*)",
  ],
}
