import { CalculateMetadataFunction } from "remotion";
import { staticFile } from "remotion";

export { GraduateIntroScene } from "./GraduateIntroScene";

type GraduateIntroProps = {
  graduateNames: string[];
};

export const calculateGraduateIntroMetadata: CalculateMetadataFunction<GraduateIntroProps> =
  async () => {
    const res = await fetch(staticFile("photos/manifest.json"));
    const { names } = await res.json() as { names: string[] };

    return {
      durationInFrames: names.length * 660,
      props: { graduateNames: names },
    };
  };
