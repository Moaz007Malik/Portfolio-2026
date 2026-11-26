import { ImageResponse } from "next/og";

export const alt = "Moaz Munawar - Full Stack Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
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
          backgroundColor: "#0a0a0a",
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(200, 255, 0, 0.15), transparent)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <h1
            style={{
              fontSize: 80,
              fontWeight: 700,
              color: "#fafafa",
              letterSpacing: "-0.05em",
              lineHeight: 1,
              margin: 0,
            }}
          >
            Moaz
          </h1>
          <h1
            style={{
              fontSize: 80,
              fontWeight: 700,
              color: "#c8ff00",
              letterSpacing: "-0.05em",
              lineHeight: 1,
              margin: 0,
            }}
          >
            Munawar
          </h1>
        </div>
        <p
          style={{
            fontSize: 28,
            color: "#666666",
            marginTop: 24,
            letterSpacing: "0.1em",
          }}
        >
          Full Stack Software Engineer
        </p>
        <p
          style={{
            fontSize: 18,
            color: "#444444",
            marginTop: 12,
          }}
        >
          MERN Stack • Next.js • TypeScript • Node.js
        </p>
        <p
          style={{
            fontSize: 16,
            color: "#333333",
            marginTop: 8,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
          }}
        >
          Lahore, Pakistan
        </p>
      </div>
    ),
    {
      ...size,
    }
  );
}
