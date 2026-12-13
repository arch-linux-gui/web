import TutorialPage from "./TutorialPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Tutorials",
  "Video tutorials for verifying the ALG ISO, making a bootable USB, installing and dual-booting ALG, and installing software on Arch Linux.",
  "/tutorials",
);

export default function Downloads() {
  return (
    <section className="relative">
      <TutorialPage />
    </section>
  );
}
