import DonationPage from "./Donates";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Donate",
  "Support Arka Linux GUI with a donation that helps the team maintain ALG and keep it free for everyone.",
  "/donate",
);

export default function Donate() {
  return (
    <section className="relative">
      <DonationPage />
    </section>
  );
}

/**
 * 
 * 
            // className="px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 w-full max-w-xs" // Original CSS
            className="px-6 py-3 bg-blue-500 text-white rounded-md w-full max-w-xs opacity-50 cursor-not-allowed" // For Testing purpose Disabled
 */
