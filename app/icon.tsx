import { ImageResponse } from "next/og";
import { readFileSync } from "fs";
import path from "path";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  const iconPath = path.join(process.cwd(), "public/assets/icon-source.png");
  const iconBuffer = readFileSync(iconPath);
  const iconBase64 = `data:image/png;base64,${iconBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          overflow: "hidden",
          borderRadius: 16,
        }}
      >
        <img
          src={iconBase64}
          alt="NUVER"
          width={64}
          height={64}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: 16,
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
