import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0F0F0F",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontSize: "14px",
              letterSpacing: "0.1em",
              color: "#444444",
              fontFamily: "monospace",
            }}
          >
            yagomatsura.dev
          </div>
          <div
            style={{
              fontSize: "52px",
              fontWeight: 300,
              letterSpacing: "-0.03em",
              color: "#FAFAFA",
              lineHeight: 1.1,
            }}
          >
            Yago Matsura / Dev & Law
          </div>
          <div
            style={{
              fontSize: "16px",
              color: "#888888",
              fontWeight: 300,
            }}
          >
            Building at the intersection of software and law
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
