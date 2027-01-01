import { ImageResponse } from "next/og";

// A tiny grid with one stretched cell, for favicons
export function renderMark(px: number, radius: number) {
  const u = px / 16;
  const block = (
    left: number,
    top: number,
    width: number,
    height: number,
    background: string,
  ) => (
    <div
      style={{
        position: "absolute",
        left: left * u,
        top: top * u,
        width: width * u,
        height: height * u,
        background,
      }}
    />
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#17123a",
          borderRadius: radius,
        }}
      >
        {block(2, 2, 8, 8, "#3d3ff0")}
        {block(11, 2, 3, 8, "#ff9ccf")}
        {block(2, 11, 8, 3, "#9debd0")}
        {block(11, 11, 3, 3, "#ff7a2f")}
      </div>
    ),
    { width: px, height: px },
  );
}
