import { ImageResponse } from "next/og";

// "SK" in Yatra One (the sign-painter heading font) on truck red, for favicons
async function loadSignFont() {
  const css = await (
    await fetch("https://fonts.googleapis.com/css2?family=Yatra+One&text=SK")
  ).text();
  const url = css.match(
    /src: url\((.+?)\) format\('(opentype|truetype)'\)/,
  )?.[1];
  if (!url) throw new Error("Yatra One font file not found");
  return (await fetch(url)).arrayBuffer();
}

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
          background: "#d6303c",
          color: "#ffc145",
          borderRadius: radius,
          fontFamily: "Yatra One",
          fontSize: px * 0.62,
        }}
      >
        SK
      </div>
    ),
    {
      width: px,
      height: px,
      fonts: [{ name: "Yatra One", data: await loadSignFont(), weight: 400 }],
    },
  );
}
