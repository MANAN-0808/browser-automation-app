import { SignIn } from "@clerk/nextjs"
import { Suspense } from "react"

import { AuthBackground } from "../../_components/auth-background"
import { relayClerkAppearance } from "../../_components/clerk-appearance"

export default function SignInPage() {
  return (
    <AuthBackground>
      <Suspense>
        <SignIn appearance={relayClerkAppearance} />
      </Suspense>
    </AuthBackground>
  )
}
