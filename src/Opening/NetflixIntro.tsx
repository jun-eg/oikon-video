import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

const FONT_FAMILY =
  "'Hiragino Maru Gothic Pro', 'M PLUS Rounded 1c', 'Noto Sans JP', 'Yu Gothic', sans-serif";
const ANZU_RED = "#E50914";

// ── タイミング ─────────────────────────────────────────────────────────
const REVEAL_START = 8;
const REVEAL_END   = 45;
const ZOOM_START  = 52;  // reveal 完了後、少し間を置いてズーム開始
export const NETFLIX_ZOOM_END   = 85;  // ズーム完了（動画をここから下に置く）
const FADEOUT_END = 105; // フェードアウト完了

export const NETFLIX_INTRO_DURATION = FADEOUT_END;

// ── N の斜め線中央のスクリーン座標 ────────────────────────────────────
// "ANZ." を 260px bold でセンタリングした場合の N の中心 X を推定:
//   総幅 ≈ 620px → 開始 x ≈ 960 - 310 = 650
//   A ≈ 165px → N 開始 ≈ 815, N 幅 ≈ 185px → N 中心 ≈ 908px
//   908 / 1920 ≈ 47.3%
const N_CENTER_X = "47.3%";
const N_CENTER_Y = "50%";

export const NetflixIntro: React.FC = () => {
  const frame = useCurrentFrame();

  // 左→右 reveal
  const revealProgress = interpolate(frame, [REVEAL_START, REVEAL_END], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // N 斜め線中央へのズームイン（Easing.in で加速していく）
  const zoomScale = interpolate(frame, [ZOOM_START, NETFLIX_ZOOM_END], [1, 30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  // ズーム完了後にフェードアウト
  const opacity = interpolate(frame, [NETFLIX_ZOOM_END, FADEOUT_END], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", opacity }}>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${zoomScale})`,
          transformOrigin: `${N_CENTER_X} ${N_CENTER_Y}`,
        }}
      >
        <div
          style={{
            fontSize: 260,
            fontWeight: 900,
            color: ANZU_RED,
            fontFamily: FONT_FAMILY,
            lineHeight: 1,
            userSelect: "none",
            clipPath: `inset(0 ${(1 - revealProgress) * 100}% 0 0)`,
          }}
        >
          ANZ.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
