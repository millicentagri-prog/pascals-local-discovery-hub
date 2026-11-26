import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Link } from "@tanstack/react-router";
import { useLang } from "@/components/LanguageProvider";
import logo from "@/assets/pascals-tech-logo.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Scan to open — Pascals Tech AI Assistant" },
      { name: "description", content: "Scan this QR code to open the Pascals Tech AI Assistant on your phone." },
      { property: "og:title", content: "Scan to open — Pascals Tech AI Assistant" },
      { property: "og:description", content: "QR code for the Pascals Tech AI Assistant." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QrPage,
});

function QrPage() {
  const { tr } = useLang();
  const [src, setSrc] = useState<string | null>(null);
  const [url, setUrl] = useState("");
  useEffect(() => {
    const u = window.location.origin + "/app";
    setUrl(u);
    void QRCode.toDataURL(u, { width: 600, margin: 2 }).then(setSrc);
  }, []);
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
      <img src={logo.url} alt="Pascals Tech logo" className="w-24 rounded-2xl" />
      <div className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-3xl font-bold"><span className="text-brand">{tr("Scan to open the app")}</span></h1>
        {src && <img src={src} alt={`QR code linking to ${url}`} className="w-72 rounded-3xl shadow-glow" />}
        <p className="break-all text-sm text-muted-foreground">{url}</p>
        {src && <a href={src} download="pascals-tech-qr.png" className="flex min-h-11 items-center rounded-full bg-brand px-6 font-semibold text-primary-foreground">{tr("Download QR")}</a>}
      </div>
        <Link to="/app" className="text-sm text-primary underline">{tr("Open the app on this device")}</Link>
    </main>
  );
}
