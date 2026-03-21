import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { buildGraduate } from "./graduates";
import { GraduateSlide } from "./GraduateSlide";

type Props = {
  graduateNames: string[];
};

export const GraduateIntroScene: React.FC<Props> = ({ graduateNames }) => {
  const graduates = graduateNames.map(buildGraduate);
  return (
    <AbsoluteFill>
      <Audio src={staticFile("movie/置手紙.mp3")} volume={0.8} />
      {graduates.map((grad, i) => (
        <Sequence key={grad.id} from={i * 660} durationInFrames={660}>
          <GraduateSlide name={grad.name} photos={grad.photos} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
