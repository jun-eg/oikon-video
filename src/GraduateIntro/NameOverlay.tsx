import "@fontsource/zen-maru-gothic/700.css";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

type Props = {
  name: string;
};

export const NameOverlay: React.FC<Props> = ({ name }) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "flex-start",
        paddingBottom: 80,
        paddingLeft: 80,
      }}
    >
      <span
        style={{
          fontFamily: "'Zen Maru Gothic', sans-serif",
          color: "white",
          fontSize: 72,
          fontWeight: 700,
          textShadow: "3px 3px 12px rgba(0,0,0,0.8)",
          opacity,
        }}
      >
        {name}さん
      </span>
    </AbsoluteFill>
  );
};
