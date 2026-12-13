import React from "react";
import Requirements from "./Requirements";
import Flavours from "./Flavours";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Downloads",
  "Download the latest ALG ISO for KDE Plasma, GNOME or XFCE, check the system requirements and verify the SHA1 checksums.",
  "/downloads",
);

export default function Downloads() {
  return (
    <section className="relative">
      <Requirements />
      <Flavours />
    </section>
  );
}
