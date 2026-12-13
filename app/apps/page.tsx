import AppsPage from "./AppsPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Archer and Explorer",
  "Archer, ALG's welcome app, and Explorer, ALG's app store: what they do and how they help you set up and maintain your system.",
  "/apps",
);

export default function Apps() {
  return (
    <section className="relative">
      <AppsPage />
    </section>
  );
}
