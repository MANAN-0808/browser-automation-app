import { SignUp } from "@clerk/nextjs"
import { Suspense } from "react"

import { AuthBackground } from "../../_components/auth-background"

export default function SignUpPage() {
  return (
    <AuthBackground>
      <Suspense>
        <SignUp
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
