"use client"

import * as Sentry from "@sentry/nextjs"
import Hls from "hls.js"
import { useEffect, useRef, useState } from "react"

import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

const POLL_INTERVAL_MS = 2000
const NOT_READY_STATUSES = new Set([202, 404, 409, 425])

type ReplayStatus =
  | { sessionId: string; status: "ready" }
  | { sessionId: string; status: "error"; message: string }

export function SessionReplay({ sessionId }: { sessionId: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [replayStatus, setReplayStatus] = useState<ReplayStatus | null>(null)

  const currentStatus =
    replayStatus?.sessionId === sessionId ? replayStatus.status : "loading"
  const errorMessage =
    replayStatus?.sessionId === sessionId && replayStatus.status === "error"
      ? replayStatus.message
      : null

  useEffect(() => {
    let cancelled = false
    let timer: ReturnType<typeof setTimeout> | undefined
    let hls: Hls | undefined
    let blobUrl: string | undefined

    const url = `/api/replays/${encodeURIComponent(sessionId)}`

    const poll = async () => {
      try {
        const res = await fetch(url, { cache: "no-store" })
        if (cancelled) return

        if (NOT_READY_STATUSES.has(res.status)) {
          timer = setTimeout(poll, POLL_INTERVAL_MS)
          return
        }

        if (!res.ok) {
          Sentry.logger.error("Failed to load session replay", {
            sessionId,
            status: res.status,
          })
          setReplayStatus({
            sessionId,
            status: "error",
            message: `Failed to load recording (${res.status})`,
          })
          return
        }

        const m3u8 = await res.text()
        if (cancelled) return

        const video = videoRef.current
        if (!video) return

        const blob = new Blob([m3u8], {
          type: "application/vnd.apple.mpegurl",
        })
        blobUrl = URL.createObjectURL(blob)

        if (Hls.isSupported()) {
          hls = new Hls()
          hls.loadSource(blobUrl)
          hls.attachMedia(video)
          setReplayStatus({ sessionId, status: "ready" })
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = blobUrl
          setReplayStatus({ sessionId, status: "ready" })
        } else {
          Sentry.logger.warn("HLS playback unsupported in browser", {
            sessionId,
          })
          setReplayStatus({
            sessionId,
            status: "error",
            message: "HLS playback is not supported in this browser.",
          })
        }
      } catch {
        if (cancelled) return
        Sentry.logger.error("Session replay network error", { sessionId })
        setReplayStatus({
          sessionId,
          status: "error",
          message: "Failed to load recording",
        })
      }
    }

    poll()

    return () => {
      cancelled = true
      if (timer) clearTimeout(timer)
      hls?.destroy()
      if (blobUrl) URL.revokeObjectURL(blobUrl)
    }
  }, [sessionId])

  return (
    <div className="relative flex size-full items-center justify-center bg-black">
      {currentStatus === "loading" && (
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Spinner className="size-4" />
          <span>Preparing recording...</span>
        </div>
      )}

      {currentStatus === "error" && (
        <p className="p-3 text-xs text-destructive">{errorMessage}</p>
      )}

      <video
        ref={videoRef}
        controls
        playsInline
        className={cn("size-full", currentStatus !== "ready" && "hidden")}
      />
    </div>
  )
}
