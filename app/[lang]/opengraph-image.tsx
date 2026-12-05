import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { BRAND } from "@/constant";
import { LOCALES, getDictionary, hasLocale } from "@/dictionaries";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { meta } = getDictionary(lang);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        background: "#ffffff",
        color: "#161616",
        borderLeft: "24px solid #b4532a",
      }}
    >
      <div style={{ fontSize: 40, color: "#b4532a", display: "flex" }}>
        {BRAND}
      </div>
      <div
        style={{
          fontSize: 84,
          lineHeight: 1.1,
          marginTop: 24,
          display: "flex",
        }}
      >
        {meta.tagline}
      </div>
      <div
        style={{ fontSize: 32, marginTop: 36, opacity: 0.6, display: "flex" }}
      >
        Avanza · Xenia · APV · Innova · Hiace
      </div>
    </div>,
    size,
  );
}
