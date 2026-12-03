import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { DeskScene } from "@/components/langkah/desk-scene";

export const metadata: Metadata = {
  title: "Langkah 1: Satu angka, dua versi | PINTAR-STAT",
};

export default function Langkah1Page() {
  const hasVo = existsSync(join(process.cwd(), "public", "pandu", "vo", "beat1-gsbpm.mp3"));
  return <DeskScene hasVo={hasVo} />;
}
