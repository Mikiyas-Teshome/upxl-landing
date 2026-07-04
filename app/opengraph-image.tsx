import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "UPXL — Upwork Chrome extension for freelancers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(145deg, #050807 0%, #0d1511 55%, #122018 100%)",
          color: "#f7faf8",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "linear-gradient(135deg, #4ade80, #a3e635)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 800,
              color: "#050807",
            }}
          >
            U
          </div>
          <span style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-0.02em" }}>UPXL</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 900 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            The Upwork Chrome Extension
          </div>
          <div style={{ fontSize: 30, color: "#9fb5a8", lineHeight: 1.35 }}>
            Vet clients · AI proposals in your voice · CRM & analytics
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {["Upwork", "Chrome extension", "GigRadar alternative", "U Never Sleep alternative"].map(
            (tag) => (
              <div
                key={tag}
                style={{
                  padding: "10px 18px",
                  borderRadius: 999,
                  border: "1px solid rgba(74, 222, 128, 0.35)",
                  background: "rgba(74, 222, 128, 0.1)",
                  color: "#4ade80",
                  fontSize: 20,
                }}
              >
                {tag}
              </div>
            ),
          )}
        </div>
      </div>
    ),
    { ...size },
  );
}
