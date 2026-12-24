import { ImageResponse } from "next/og";

/**
 * Code-generated app icon (same design as app/icon.svg).
 * Generated at request/build time so the repo needs no binary PNG assets.
 * `maskable` renders full-bleed with safe-zone padding for Android adaptive icons.
 */
export function renderAppIcon(size: number, maskable = false) {
  const pad = maskable ? size * 0.14 : 0;
  const inner = size - pad * 2;
  const radius = maskable ? 0 : inner * 0.25;
  const docW = inner * 0.42;
  const docH = inner * 0.52;
  const badge = inner * 0.3;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: maskable ? "#2563EB" : "transparent",
        }}
      >
        <div
          style={{
            width: `${inner}px`,
            height: `${inner}px`,
            borderRadius: `${radius}px`,
            background: "#2563EB",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <div
            style={{
              width: `${docW}px`,
              height: `${docH}px`,
              borderRadius: `${inner * 0.05}px`,
              background: "#FFFFFF",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: `${inner * 0.07}px`,
              paddingLeft: `${inner * 0.08}px`,
            }}
          >
            <div
              style={{
                width: `${inner * 0.24}px`,
                height: `${inner * 0.045}px`,
                borderRadius: `${inner * 0.03}px`,
                background: "#2563EB",
              }}
            />
            <div
              style={{
                width: `${inner * 0.18}px`,
                height: `${inner * 0.045}px`,
                borderRadius: `${inner * 0.03}px`,
                background: "#2563EB",
              }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              right: `${inner * 0.14}px`,
              bottom: `${inner * 0.14}px`,
              width: `${badge}px`,
              height: `${badge}px`,
              borderRadius: "50%",
              background: "#10B981",
              border: `${Math.max(2, inner * 0.03)}px solid #2563EB`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontSize: `${inner * 0.17}px`,
              fontWeight: 800,
              fontFamily: "sans-serif",
            }}
          >
            ✓
          </div>
        </div>
      </div>
    ),
    { width: size, height: size }
  );
}
