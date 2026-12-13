import React from "react";
import ThankYouPage from "./thank";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Thank You",
  "Thank you for your donation to Arka Linux GUI; you will be redirected to the home page shortly.",
  "/donate/thank-you",
);

export default function Donate() {
  return (
    <section className="relative">
      <ThankYouPage />
    </section>
  );
}
