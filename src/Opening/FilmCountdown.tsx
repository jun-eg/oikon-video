import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const FilmCountdown: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const count = 5 - Math.floor(frame / fps);
  const frameInCount = frame % fps;

  // Brief white flash at each number cut
  const cutFlash = interpolate(
    frameInCount,
    [0, 2, fps - 3, fps - 1],
    [0.35, 0, 0, 0.35],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Deterministic scratch line position per frame
  const scratchX = ((frame * 233 + 100) % 1720) + 100;
  const scratchVisible = frame % 4 === 0 || frame % 7 === 0;

  if (count <= 0) return null;

  return (
    <AbsoluteFill style={{ backgroundColor: "#080808" }}>
      {/* Film grain via SVG feTurbulence */}
      <svg
        style={{ position: "absolute", width: "100%", height: "100%", opacity: 0.07 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id={`grain${frame}`} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="4"
              seed={frame * 11}
            />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter={`url(#grain${frame})`} />
      </svg>

      {/* Top guide line */}
      <div
        style={{
          position: "absolute",
          top: 110,
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "center",
          padding: "0 100px",
        }}
      >
        <div style={{ flex: 1, height: 1, background: "#4a4a4a" }} />
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: "50%",
            border: "1px solid #4a4a4a",
            flexShrink: 0,
            margin: "0 10px",
          }}
        />
        <div style={{ flex: 1, height: 1, background: "#4a4a4a" }} />
      </div>

      {/* Bottom guide line */}
      <div
        style={{
          position: "absolute",
          bottom: 110,
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "center",
          padding: "0 100px",
        }}
      >
        <div style={{ flex: 1, height: 1, background: "#4a4a4a" }} />
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: "50%",
            border: "1px solid #4a4a4a",
            flexShrink: 0,
            margin: "0 10px",
          }}
        />
        <div style={{ flex: 1, height: 1, background: "#4a4a4a" }} />
      </div>

      {/* Large circular guide */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            width: 620,
            height: 620,
            borderRadius: "50%",
            border: "1px solid #2e2e2e",
          }}
        />
      </AbsoluteFill>

      {/* Frame counter (film style) */}
      <div
        style={{
          position: "absolute",
          top: 44,
          right: 100,
          color: "#383838",
          fontFamily: "monospace",
          fontSize: 18,
          letterSpacing: "0.1em",
        }}
      >
        {String(frame).padStart(4, "0")}
      </div>

      {/* Count number */}
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            fontSize: 380,
            fontWeight: 900,
            color: "#ffffff",
            fontFamily: "monospace",
            lineHeight: 1,
          }}
        >
          {count}
        </div>
      </AbsoluteFill>

      {/* Vertical scratch artifact */}
      {scratchVisible && (
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: scratchX,
            width: 1,
            background: "rgba(255,255,255,0.15)",
          }}
        />
      )}

      {/* Per-cut flash */}
      <AbsoluteFill style={{ backgroundColor: "white", opacity: cutFlash }} />
    </AbsoluteFill>
  );
};
