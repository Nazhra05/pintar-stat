import type { Metadata } from "next";
import { DeskScene } from "@/components/langkah/desk-scene";

export const metadata: Metadata = {
  title: "Langkah 1: Satu angka, dua versi | PINTAR-STAT",
};

export default function Langkah1Page() {
  return <DeskScene />;
}
