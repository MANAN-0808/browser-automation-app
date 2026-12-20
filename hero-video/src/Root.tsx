import { Composition } from "remotion"
import { RelayHero } from "./RelayHero"
import { RelayHeroLoop } from "./RelayHeroLoop"

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="RelayHero"
        component={RelayHero}
        durationInFrames={786}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="RelayHeroLoop"
        component={RelayHeroLoop}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  )
}
