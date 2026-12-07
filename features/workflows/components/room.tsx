"use client";

import { Spinner } from "@/components/ui/spinner";
import { LiveMap, LiveObject } from "@liveblocks/client";
import {
  ClientSideSuspense,
  LiveblocksProvider,
  RoomProvider,
} from "@liveblocks/react/suspense";
import type { ReactNode } from "react";

export function Room({
  roomId,
  children,
}: {
  roomId: string
  children: ReactNode
}) {
  return (
    <LiveblocksProvider
      throttle={16}
      authEndpoint="/api/liveblocks/auth"
      resolveUsers={async ({ userIds }) => {
        try {
          const response = await fetch("/api/liveblocks/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userIds }),
          });

          if (!response.ok) {
            return undefined;
          }

          return await response.json();
        } catch {
          return undefined;
        }
      }}
    >
      <RoomProvider
        id={roomId}
        initialStorage={{
          shapes: new LiveMap([
            [
              "shape-1",
              new LiveObject({ x: 100, y: 120, fill: "#f59e0b" }),
            ],
            [
              "shape-2",
              new LiveObject({ x: 280, y: 200, fill: "#8b5cf6" }),
            ],
          ]),
        }}
      >
        <ClientSideSuspense fallback={<div className="flex min-h-svh items-center justify-center">
          <Spinner className="size-6 text-muted-foreground"/>
        </div>}>
          {children}
        </ClientSideSuspense>
      </RoomProvider>
    </LiveblocksProvider>
  );
}