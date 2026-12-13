import React from "react";
import Requirements from "./Requirements";
import Flavours from "./Flavours";
import { pageMetadata } from "@/lib/metadata";
import BootMenuNote from "./BootMenuNote";

export const metadata = pageMetadata(
  "Downloads",
  "Download the latest ALG ISO for KDE Plasma, GNOME or XFCE, check the system requirements, pick the right boot menu entry and verify the checksums.",
  "/downloads",
);

export default function Downloads() {
  return (
    <section className="relative">
      <Requirements />
      <BootMenuNote />
      <Flavours />
    </section>
  );
}
