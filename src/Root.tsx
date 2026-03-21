import "./index.css";
import { Composition, Folder } from "remotion";
import { HelloWorld, myCompSchema } from "./HelloWorld";
import { Logo, myCompSchema2 } from "./HelloWorld/Logo";
import { Opening, OPENING_DURATION_FRAMES } from "./Opening";
import { GraduateIntroScene, calculateGraduateIntroMetadata } from "./GraduateIntro";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="anzu">
        <Composition
          id="Opening"
          component={Opening}
          durationInFrames={OPENING_DURATION_FRAMES}
          fps={30}
          width={1920}
          height={1080}
        />
        <Composition
          id="GraduateIntro"
          component={GraduateIntroScene}
          calculateMetadata={calculateGraduateIntroMetadata}
          durationInFrames={660}
          defaultProps={{ graduateNames: [] }}
          fps={30}
          width={1920}
          height={1080}
        />
      </Folder>

      <Folder name="HelloWorld">
        <Composition
          id="HelloWorld"
          component={HelloWorld}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          schema={myCompSchema}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
            logoColor1: "#91EAE4",
            logoColor2: "#86A8E7",
          }}
        />

        {/* Mount any React component to make it show up in the sidebar and work on it individually! */}
        <Composition
          id="OnlyLogo"
          component={Logo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          schema={myCompSchema2}
          defaultProps={{
            logoColor1: "#91dAE2" as const,
            logoColor2: "#86A8E7" as const,
          }}
        />
      </Folder>
    </>
  );
};
