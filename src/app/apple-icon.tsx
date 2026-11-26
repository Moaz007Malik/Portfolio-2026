import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 100,
          fontWeight: 700,
          background: "#0a0a0a",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 36,
          position: "relative",
        }}
      >
        <span style={{ color: "#fafafa" }}>M</span>
        <div
          style={{
            position: "absolute",
            bottom: 25,
            right: 25,
            width: 24,
            height: 24,
            borderRadius: "50%",
            backgroundColor: "#c8ff00",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
