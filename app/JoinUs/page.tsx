import Career from "./Career";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Join Us",
  "Open roles on the Arka Linux GUI team, from frontend and systems engineering to documentation and community management, and how to apply.",
  "/JoinUs",
);

export default function JoinUsPage() {
  return (
    <section className="relative">
      <Career />
    </section>
  );
}
