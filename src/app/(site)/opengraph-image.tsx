import { backupContent, getContent } from "@/src/lib/content";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = `${backupContent.profile.name}, ${backupContent.profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const getPhoto = async (photo = "") => {
  // An uploaded photo, as a JPG because this image can't use WebP.
  if (photo.startsWith("https://")) {
    return photo.replace(
      "/upload/",
      "/upload/c_fill,g_north,w_640,h_854,f_jpg/",
    );
  }

  const file = await readFile(
    path.join(process.cwd(), "public/images/profile.jpg"),
    "base64",
  );
  return `data:image/jpeg;base64,${file}`;
};

export default async function OpengraphImage() {
  const { profile } = await getContent();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 80,
          background: "#0b0b0c",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 660 }}>
          <div style={{ fontSize: 72, lineHeight: 1.1, color: "#fafaf9" }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 34, marginTop: 28, color: "#8ea6ff" }}>
            {profile.headline}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={await getPhoto(profile.photo)}
          alt=""
          width={320}
          height={427}
          style={{ borderRadius: 24, objectFit: "cover" }}
        />
      </div>
    ),
    size,
  );
}
