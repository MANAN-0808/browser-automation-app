import { SignIn } from "@clerk/nextjs"
import { Suspense } from "react"

import { AuthBackground } from "../../_components/auth-background"

export default function SignInPage() {
  return (
    <AuthBackground>
      <Suspense>
        <SignIn
          appearance={{
            elements: {
              rootBox: "max-w-full",
              cardBox: "max-w-full",
            },
          }}
        />
      </Suspense>
    </AuthBackground>
  )
}
