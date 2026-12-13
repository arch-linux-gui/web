import ReleasePage from "./ReleasePage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Releases",
  "Release notes, changelogs and download links for every Arka Linux GUI release.",
  "/releases",
);

export default function Releases() {
  return (
    <section className="relative">
      <ReleasePage />
    </section>
  );
}
