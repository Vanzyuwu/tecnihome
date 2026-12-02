import { ImageResponse } from "next/og";

/**
 * Imagen que aparece al compartir el link (WhatsApp, Facebook).
 * Hecha con texto y formas: no usa fotos ni datos inventados.
 */
export const alt = "Tecnihome ayudando con sentido: barras de seguridad para el baño, instaladas en su casa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function ImagenParaCompartir() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#1f2a44", color: "#fff", padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 96, height: 96, borderRadius: 22, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="64" height="64" viewBox="0 0 32 32" fill="none" stroke="#1e5aa8" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 15 16 6l11 9" />
              <path d="M8 13v13h16V13" />
              <path d="M12 20h8" strokeWidth="3.4" />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 52, fontWeight: 700 }}>Tecnihome</div>
            <div style={{ fontSize: 30, opacity: 0.9 }}>ayudando con sentido</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1 }}>Barras de seguridad para el baño, instaladas en su casa</div>
          <div style={{ fontSize: 32, opacity: 0.9 }}>Región Metropolitana · Envíos a todo Chile · Cotice por WhatsApp</div>
        </div>
      </div>
    ),
    size,
  );
}
