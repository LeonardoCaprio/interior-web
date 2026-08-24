import { ImageResponse } from "next/og";

export const alt = "Ruang Rapi — Interior dan kontraktor Pekanbaru";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "stretch",
        background: "#edefe9",
        color: "#171d18",
        display: "flex",
        height: "100%",
        padding: "68px",
        width: "100%",
      }}
    >
      <div
        style={{
          border: "2px solid #cdd2c8",
          borderRadius: "28px",
          display: "flex",
          flex: 1,
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ alignItems: "center", display: "flex", gap: "18px" }}>
            <div
              style={{
                alignItems: "center",
                background: "#1f3a2c",
                borderRadius: "16px",
                color: "#edefe9",
                display: "flex",
                fontSize: "30px",
                fontWeight: 800,
                height: "64px",
                justifyContent: "center",
                width: "64px",
              }}
            >
              RR
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "28px", fontWeight: 800 }}>Ruang Rapi</span>
              <span style={{ color: "#5b645c", fontSize: "18px" }}>
                Pekanbaru, Riau
              </span>
            </div>
          </div>
          <span style={{ color: "#9e5518", fontSize: "20px", fontWeight: 700 }}>
            Desain · Build · Renovasi
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "900px" }}>
          <span
            style={{
              fontSize: "72px",
              fontWeight: 800,
              letterSpacing: "-3px",
              lineHeight: 1.04,
            }}
          >
            Ruang yang rapi. Proses yang transparan.
          </span>
          <span style={{ color: "#55705c", fontSize: "27px", marginTop: "22px" }}>
            Interior dan kontraktor untuk rumah serta tempat usaha di Pekanbaru.
          </span>
        </div>

        <div
          style={{
            background: "#9e5518",
            bottom: "-2px",
            display: "flex",
            height: "10px",
            left: "56px",
            position: "absolute",
            right: "56px",
          }}
        />
      </div>
    </div>,
    size,
  );
}
