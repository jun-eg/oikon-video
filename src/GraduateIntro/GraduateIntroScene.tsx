import { AbsoluteFill, Sequence } from "remotion";
import { buildGraduate } from "./graduates";
import { GraduateSlide } from "./GraduateSlide";

type Props = {
  graduateNames: string[];
};

export const GraduateIntroScene: React.FC<Props> = ({ graduateNames }) => {
  const graduates = graduateNames.map(buildGraduate);
  return (
    <AbsoluteFill>
      {graduates.map((grad, i) => (
        <Sequence key={grad.id} from={i * 660} durationInFrames={660}>
          <GraduateSlide name={grad.name} photos={grad.photos} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
