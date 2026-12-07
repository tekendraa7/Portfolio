import { ImageResponse } from "next/og";
import { site } from "@/data/site";

/**
 * Social preview image (1200×630) for Open Graph and Twitter cards.
 * Pages pass their title: /og?title=Projects
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const raw = searchParams.get("title")?.slice(0, 90);
  const title = raw && raw !== site.name ? raw : "Cybersecurity, Linux & secure web";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#eef1f7",
          backgroundColor: "#05070d",
          backgroundImage: "linear-gradient(135deg, #22357f 0%, #05070d 52%, #3a2580 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            alignSelf: "flex-start",
            gap: 14,
            padding: "12px 26px",
            borderRadius: 999,
            border: "1px solid rgba(255,255,255,0.25)",
            background: "rgba(255,255,255,0.1)",
            fontSize: 28,
          }}
        >
          <div style={{ display: "flex", width: 14, height: 14, borderRadius: 999, background: "#e9d3a6" }} />
          <span>tekendrabhandari.com.np</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 84, lineHeight: 1.02, letterSpacing: "-0.03em", fontWeight: 600 }}>
            {title}
          </div>
          <div style={{ display: "flex", fontSize: 34, color: "#a3abbd" }}>
            {`${site.name}, ${site.role}`}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, immutable" },
    },
  );
}
