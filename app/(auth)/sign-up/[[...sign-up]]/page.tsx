import { SignUp } from "@clerk/nextjs"
import { Suspense } from "react"

import { AuthBackground } from "../../_components/auth-background"
import { relayClerkAppearance } from "../../_components/clerk-appearance"

export default function SignUpPage() {
  return (
    <AuthBackground>
      <Suspense>
        <SignUp appearance={relayClerkAppearance} />
      </Suspense>
    </AuthBackground>
  )
}
