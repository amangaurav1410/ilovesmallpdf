import { ImageResponse } from "next/og";

export const alt = "iLoveSmallPDF — Free Browser-Based PDF, Video, Image & Invoice Tools";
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
          padding: "64px",
          background:
            "linear-gradient(135deg, #0F172A 0%, #1E3A8A 48%, #4F46E5 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "#2563EB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 800,
              boxShadow: "0 10px 25px rgba(37,99,235,0.4)",
            }}
          >
            iL
          </div>
          <div style={{ fontSize: "34px", fontWeight: 800, letterSpacing: "-0.02em" }}>
            iLoveSmallPDF
          </div>
          <div
            style={{
              marginLeft: "auto",
              padding: "10px 22px",
              borderRadius: "999px",
              background: "rgba(16, 185, 129, 0.18)",
              border: "1.5px solid #34D399",
              color: "#A7F3D0",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            Browser-based file processing
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
            }}
          >
            Free PDF, Video, Image &amp; Invoice Tools — In Your Browser
          </div>
          <div style={{ fontSize: "25px", color: "#CBD5E1", lineHeight: 1.4 }}>
            Edit PDF text with a close font match • Compress MP4, MOV &amp; WebM • Remove Backgrounds with AI •
            Exam 20KB/50KB Resizer • UPI QR &amp; GST Invoices
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: "20px" }}>
          {["No Login", "No Watermarks", "Free to use", "ilovesmallpdf.in"].map((tag) => (
            <div
              key={tag}
              style={{
                padding: "10px 20px",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.12)",
                color: "#F8FAFC",
                fontWeight: 600,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}

