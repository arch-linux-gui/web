import { Link } from "next-view-transitions";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface LayoutProps {
  children: ReactNode;
}

const DonationBubble: React.FC<LayoutProps> = ({ children }) => {
  const pathname = usePathname();
  const isDonatePage =
    pathname.startsWith("/donate") ||
    pathname.startsWith("/careers") ||
    pathname.startsWith("/apply") ||
    pathname.startsWith("/docs");

  return (
    <div className="min-h-screen flex flex-col relative">
      <main className="grow">
        <Navbar />
        {children}
        <Footer />
      </main>
      {!isDonatePage && (
        <Link
          href="/donate"
          className="fixed w-14 h-14 bg-[#F97316] rounded-full flex items-center justify-center shadow-lg hover:bg-[#f1581cd4] transition duration-300 bottom-20 right-4 md:bottom-24 md:right-6 lg:w-14 lg:h-14 lg:bottom-6 z-50"
        >
          <Image
            src="/donate.png"
            alt="icon"
            width={24}
            height={24}
            className="lg:w-6 lg:h-6"
          />
        </Link>
      )}
    </div>
  );
};

export default DonationBubble;
