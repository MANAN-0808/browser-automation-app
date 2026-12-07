"use client";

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
     publicApiKey={process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY!}>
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
        <ClientSideSuspense fallback={<div>Loading…</div>}>
          {children}
        </ClientSideSuspense>
      </RoomProvider>
    </LiveblocksProvider>
  );
}