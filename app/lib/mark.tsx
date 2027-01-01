import { ImageResponse } from "next/og";

// A small diamond kite, for favicons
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
          background: "#6ab5ec",
          borderRadius: radius,
        }}
      >
        <svg width={px * 0.86} height={px * 0.86} viewBox="0 0 100 100">
          <path d="M50 2 96 48 50 98 4 48Z" fill="#d42f3f" />
          <path d="M50 2 96 48H4Z" fill="#f7a81b" />
          <path d="M50 26 72 48 50 72 28 48Z" fill="#fffdf7" />
        </svg>
      </div>
    ),
    { width: px, height: px },
  );
}
