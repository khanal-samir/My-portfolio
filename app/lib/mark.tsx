import { ImageResponse } from "next/og";

// A lit match on label red, for favicons
export function renderMark(px: number, radius: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#b8241a",
          borderRadius: radius,
        }}
      >
        <svg width={px * 0.78} height={px * 0.86} viewBox="0 0 40 44">
          <path d="M18 24h4v20h-4Z" fill="#eeede3" />
          <path d="M20 0C34 12 32 26 20 28C8 26 6 12 20 0Z" fill="#f4b41a" />
          <path d="M20 12c6 7 6 13 0 15c-6-2-6-8 0-15Z" fill="#0b5556" />
        </svg>
      </div>
    ),
    { width: px, height: px },
  );
}
