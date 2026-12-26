import React from "react";
import AboutPage from "./aboutus";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About Us",
  "Meet the team behind Arka Linux GUI, formerly Arch Linux GUI, and learn why the project makes Arch Linux easy to install and use.",
  "/about",
);

export default function Downloads() {
  return (
    <section className="relative">
      <AboutPage />
    </section>
  );
}
