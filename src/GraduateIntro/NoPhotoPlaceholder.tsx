import { AbsoluteFill } from "remotion";

export const NoPhotoPlaceholder: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#888",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 16,
      }}
    >
      <svg
        width="80"
        height="80"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="12" cy="12" r="3" />
        <path d="M8.5 5L9.5 3h5l1 2" />
      </svg>
      <span style={{ color: "white", fontSize: 32, fontWeight: "bold" }}>
        No Photo
      </span>
    </AbsoluteFill>
  );
};
