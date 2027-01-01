import { ImageResponse } from "next/og";

// A tuning knob on teal enamel, for favicons
export async function renderMark(px: number, radius: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#11676d",
          borderRadius: radius,
        }}
      >
        <div
          style={{
            width: px * 0.72,
            height: px * 0.72,
            display: "flex",
            justifyContent: "center",
            borderRadius: px,
            background: "#e3e5e2",
            border: `${Math.round(px * 0.05)}px solid #8c928f`,
          }}
        >
          <div
            style={{
              width: px * 0.1,
              height: px * 0.28,
              marginTop: px * 0.03,
              borderRadius: px,
              background: "#e5432a",
            }}
          />
        </div>
      </div>
    ),
    { width: px, height: px },
  );
}
