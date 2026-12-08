import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS/macOS home-screen & bookmark icon: brand north-star / compass mark on brand blue.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#008bdc",
        }}
      >
        <svg width="104" height="104" viewBox="0 0 24 24" fill="#ffffff">
          <path d="M12 1.5 L14.3 9.7 L22.5 12 L14.3 14.3 L12 22.5 L9.7 14.3 L1.5 12 L9.7 9.7 Z" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
