import { Sequence } from "remotion"
import { Scene0Hook } from "./scenes/Scene0Hook"
import { Scene1Run } from "./scenes/Scene1Run"
import { Scene2Recover } from "./scenes/Scene2Recover"
import { Scene3Edit } from "./scenes/Scene3Edit"
import { Scene4Output } from "./scenes/Scene4Output"
import { Scene7Headline } from "./scenes/Scene7Headline"
import { Scene8Ticker } from "./scenes/Scene8Ticker"
import { Scene9EndCard } from "./scenes/Scene9EndCard"

export function RelayHero() {
  return (
    <>
      {/* 0: Opening Hook (4.0 s) */}
      <Sequence from={0} durationInFrames={120}>
        <Scene0Hook />
      </Sequence>

      {/* 1: Live workflow run + monospace logs (6.0 s) */}
      <Sequence from={120} durationInFrames={180}>
        <Scene1Run />
      </Sequence>

      {/* 2: Failure detection & recovery (2.0 s) */}
      <Sequence from={300} durationInFrames={60}>
        <Scene2Recover />
      </Sequence>

      {/* 3: Edit instructions in plain words (4.0 s) */}
      <Sequence from={360} durationInFrames={120}>
        <Scene3Edit />
      </Sequence>

      {/* 4: Session replay in, structured table out (4.0 s) */}
      <Sequence from={480} durationInFrames={120}>
        <Scene4Output />
      </Sequence>

      {/* 5: Kinetic bridge headline (2.0 s) */}
      <Sequence from={600} durationInFrames={60}>
        <Scene7Headline />
      </Sequence>

      {/* 6: Rapid 12-item stack ticker (3.0 s) */}
      <Sequence from={660} durationInFrames={90}>
        <Scene8Ticker />
      </Sequence>

      {/* 7: Closing end card (1.2 s) */}
      <Sequence from={750} durationInFrames={36}>
        <Scene9EndCard />
      </Sequence>
    </>
  )
}
