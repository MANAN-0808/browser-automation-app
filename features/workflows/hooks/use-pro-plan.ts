"use client"

import { useAuth } from "@clerk/nextjs"
import { useRouter } from "next/navigation"
import { useCallback } from "react"

export function useProPlan() {
  const { has, orgId, isLoaded } = useAuth()
  const router = useRouter()

  const isPro = Boolean(isLoaded && orgId && has?.({ plan: "pro" }))

  const upgrade = useCallback(() => {
    router.push("/pricing")
  }, [router])

  return { isPro, isLoaded, upgrade }
}
