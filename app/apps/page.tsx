import Metadata from "@/components/metadata";
import AppsPage from "./AppsPage";

export const metadata = {
  title: "Archer and Explorer",
  description:
    "Archer, ALG's welcome app, and Explorer, ALG's app store: what they do and how they help you set up and maintain your system.",
};

export default function Apps() {
  return (
    <section className="relative">
      <Metadata params="Archer and Explorer" />
      <AppsPage />
    </section>
  );
}
