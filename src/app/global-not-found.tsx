import type { Metadata } from "next";
import "./(site)/globals.css";
import { fontVars } from "@/lib/fonts";
import { Sprite } from "@/components/Sprite";
import { NotFoundBody } from "@/components/NotFoundBody";

export const metadata: Metadata = { title: "Page not found | Sisdial", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="en-IN" className={fontVars}>
      <body><Sprite /><main>
        <NotFoundBody />
      </main></body>
    </html>
  );
}
