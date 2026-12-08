import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Same node motif as icon.svg. iOS rounds the corners itself, so the square is full-bleed. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#080B0D" }}>
        <svg width={180} height={180} viewBox="0 0 32 32">
          <path d="M0 16H8" stroke="#36E6A0" strokeWidth={2} />
          <rect x={8} y={8} width={16} height={16} fill="#36E6A0" />
          <rect x={13} y={13} width={6} height={6} fill="#080B0D" />
          <path d="M24 16H32" stroke="#23332F" strokeWidth={2} />
        </svg>
      </div>
    ),
    size,
  );
}
