import Hero from "@/components/Hero";
import { WhyALGSection, FeaturesDeepDiveSection } from "@/components/WhatsNew";
import { Gallery, GetStartedSection } from "@/components/gallery";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  undefined,
  "Arka Linux GUI (ALG) is a beginner-friendly Arch Linux distribution with pre-themed KDE Plasma, GNOME and XFCE editions and an offline graphical installer.",
  "/",
);

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Hero />
      <WhyALGSection />
      <FeaturesDeepDiveSection />
      <Gallery />
      <GetStartedSection />
    </main>
  );
}
