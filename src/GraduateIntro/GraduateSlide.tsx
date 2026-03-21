import { useState } from "react";
import { AbsoluteFill, Img, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Graduate } from "./types";
import { NoPhotoPlaceholder } from "./NoPhotoPlaceholder";
import { NameOverlay } from "./NameOverlay";

type Props = {
  name: string;
  photos: Graduate["photos"];
};

const SEQUENCE_CONFIGS: { from: number; duration: number }[] = [
  { from: 0,   duration: 120 },
  { from: 120, duration: 120 },
  { from: 240, duration: 120 },
  { from: 360, duration: 120 },
  { from: 480, duration: 180 }, // 5秒表示 + 1秒フェードアウト
];

type PhotoLayerProps = {
  src: string | null;
  idx: number;
  name: string;
};

const PhotoLayer: React.FC<PhotoLayerProps> = ({ src, idx, name }) => {
  const frame = useCurrentFrame();
  const [error, setError] = useState(false);

  const opacity = interpolate(
    frame,
    idx === 4 ? [0, 15, 150, 180] : [0, 15],
    idx === 4 ? [0, 1,   1,   0] : [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  if (src === null || error) {
    return <NoPhotoPlaceholder />;
  }

  return (
    <AbsoluteFill>
      <Img
        src={src}
        onError={() => setError(true)}
        style={{ width: "100%", height: "100%", objectFit: "contain", opacity }}
      />
      {idx === 4 && (
        <Sequence from={60}>
          <NameOverlay name={name} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

export const GraduateSlide: React.FC<Props> = ({ name, photos }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {SEQUENCE_CONFIGS.map((config, idx) => (
        <Sequence key={idx} from={config.from} durationInFrames={config.duration}>
          <PhotoLayer src={photos[idx] ?? null} idx={idx} name={name} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
