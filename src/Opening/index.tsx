import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame, Video } from "remotion";

import { FilmCountdown } from "./FilmCountdown";
import { NetflixIntro, NETFLIX_INTRO_DURATION, NETFLIX_ZOOM_END } from "./NetflixIntro";

// ── タイミング ────────────────────────────────────────────────────────
const COUNTDOWN_DURATION = 150; // 5 秒
const FLASH_PEAK         = 150;
const FLASH_END          = FLASH_PEAK + 16; // 166: フラッシュ消え切るフレーム
const NETFLIX_START      = FLASH_END - 15;  // 151: フラッシュ終了 0.5 秒前から opacity 0 で差し込む

// 動画はズーム完了と同時に下層で再生開始 → NetflixIntro のフェードアウトで徐々に見える
const VIDEO_START    = NETFLIX_START + NETFLIX_ZOOM_END; // 236f

// 9.11秒から1秒で黒フェードイン → 10.11秒でカット
const FADEOUT_START = Math.round(9.11 * 30); // 273f
const FADEOUT_END   = FADEOUT_START + 30;    // 303f

export const OPENING_DURATION_FRAMES = FADEOUT_END;

// ── 動画レイヤー ──────────────────────────────────────────────────────
const VideoLayer: React.FC = () => {
  return (
    <AbsoluteFill>
      <Video
        src={staticFile("movie/netflixイントロ素材.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </AbsoluteFill>
  );
};

// ── Opening ───────────────────────────────────────────────────────────
export const Opening: React.FC = () => {
  const frame = useCurrentFrame();

  const flashOpacity = interpolate(
    frame,
    [FLASH_PEAK - 10, FLASH_PEAK, FLASH_END],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000000",
        opacity: interpolate(frame, [FADEOUT_START, FADEOUT_END], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      {/* Phase 1: フィルムカウントダウン */}
      <Sequence from={0} durationInFrames={COUNTDOWN_DURATION} premountFor={0}>
        <FilmCountdown />
      </Sequence>

      {/* カウントダウンビープ音（各秒の先頭）*/}
      {[0, 30, 60, 90, 120].map((startFrame) => (
        <Sequence key={startFrame} from={startFrame} durationInFrames={30}>
          <Audio src={staticFile("movie/countdown-beep.mp3")} volume={0.6} />
        </Sequence>
      ))}

      {/* 音源: 5.18秒目（= frame 155）から再生 */}
      <Sequence from={155}>
        <Audio src={staticFile("movie/netflix音源.mp3")} />
      </Sequence>

      {/* Phase 2-bg: 動画（ズーム完了と同時に下層で再生開始）*/}
      <Sequence from={VIDEO_START} durationInFrames={OPENING_DURATION_FRAMES - VIDEO_START}>
        <VideoLayer />
      </Sequence>

      {/* Phase 2-fg: Netflix 風イントロ（フラッシュ終了 0.5 秒前から opacity 0 で差し込み、クロスフェード）*/}
      <Sequence from={NETFLIX_START} durationInFrames={NETFLIX_INTRO_DURATION}>
        <AbsoluteFill
          style={{
            opacity: interpolate(frame, [NETFLIX_START, FLASH_END], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <NetflixIntro />
        </AbsoluteFill>
      </Sequence>

      {/* 白フラッシュ（カウントダウン → イントロ）*/}
      <AbsoluteFill
        style={{
          backgroundColor: "white",
          opacity: flashOpacity,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
