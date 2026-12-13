"use client";

import { motion } from "motion/react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Cpu,
  Download,
  ExternalLink,
  FileCode,
  Globe,
  HardDrive,
  ListChecks,
  Monitor,
  Package,
  Palette,
  RefreshCw,
  Replace,
  Search,
  Settings,
  ShieldCheck,
  Terminal,
  TriangleAlert,
} from "lucide-react";
import { ScreenshotSwitcher, type Screenshot } from "./ScreenshotSwitcher";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const archerShots: Screenshot[] = [
  {
    src: "/screenshots/archer-home-light.webp",
    darkSrc: "/screenshots/archer-home-dark.webp",
    width: 780,
    height: 579,
    alt: "Archer's main window with buttons for the app store, hardware and drivers, themes, screen resolution, system update and mirror list",
    label: "Home",
    caption: "The main window, with a button for each tool.",
  },
  {
    src: "/screenshots/archer-hardware-light.webp",
    darkSrc: "/screenshots/archer-hardware-dark.webp",
    width: 780,
    height: 1003,
    alt: "Archer's Hardware and Drivers page showing the processor, graphics card, memory and optional drivers",
    label: "Hardware and Drivers",
    caption: "Hardware and Drivers: what is in your computer, which driver it uses, and optional drivers.",
  },
  {
    src: "/screenshots/archer-themes-light.webp",
    darkSrc: "/screenshots/archer-themes-dark.webp",
    width: 780,
    height: 825,
    alt: "Archer's theme selector with previews of light and dark themes",
    label: "Themes",
    caption: "Themes: the desktop's own themes and ALG's themes, light and dark, with previews.",
  },
  {
    src: "/screenshots/archer-mirrors-light.webp",
    darkSrc: "/screenshots/archer-mirrors-dark.webp",
    width: 780,
    height: 879,
    alt: "Archer's mirror list page with a list of countries, protocols and sort order",
    label: "Mirrors",
    caption: "Mirror list: pick countries, and Archer ranks their mirrors.",
  },
];

const explorerShots: Screenshot[] = [
  {
    src: "/screenshots/explorer-home-dark.webp",
    width: 1280,
    height: 800,
    alt: "Explorer's home tab with featured packages such as Firefox, GIMP and VLC",
    label: "Home",
    caption: "Home: featured packages, with the ones you already have marked as installed.",
  },
  {
    src: "/screenshots/explorer-search-dark.webp",
    width: 1280,
    height: 800,
    alt: "Explorer's search tab showing results for firefox",
    label: "Search",
    caption: "Search: the official repositories and the AUR in one place.",
  },
  {
    src: "/screenshots/explorer-details-window-dark.webp",
    width: 1280,
    height: 800,
    alt: "Explorer's package details window for Firefox over the search results",
    label: "Details",
    caption: "Package details: version, maintainer, website and dependencies.",
  },
  {
    src: "/screenshots/explorer-updates-dark.webp",
    width: 1280,
    height: 800,
    alt: "Explorer's updates tab listing available updates",
    label: "Updates",
    caption: "Updates: everything that has a newer version, and one button to update it all.",
  },
  {
    src: "/screenshots/explorer-conflicts-dark.webp",
    width: 960,
    height: 720,
    alt: "Explorer's install confirmation listing two NVIDIA packages that will be removed",
    label: "Conflicts",
    caption:
      "Switching NVIDIA driver generations: Explorer lists the packages it has to remove and waits for you to agree.",
  },
  {
    src: "/screenshots/explorer-settings-dark.webp",
    width: 1280,
    height: 800,
    alt: "Explorer's settings tab with checkboxes for the package repositories and Chaotic-AUR setup",
    label: "Settings",
    caption: "Settings: turn on multilib, ALG's repositories and Chaotic-AUR.",
  },
];

const archerFeatures: Feature[] = [
  {
    icon: Download,
    title: "Install ALG",
    description:
      "On the live ISO, Archer starts the Calamares installer. After installation, its Launch App Store button opens Explorer.",
  },
  {
    icon: Cpu,
    title: "Hardware and Drivers",
    description:
      "Shows your processor, graphics cards and memory, and tells you when you run in a virtual machine. For each graphics card it says in plain words which driver is in use.",
  },
  {
    icon: HardDrive,
    title: "Optional drivers",
    description:
      "Offers processor microcode, the NVIDIA driver for your card's generation, Vulkan, Intel video decoding, nvidia-prime on hybrid laptops and guest tools for virtual machines. Nothing is selected for you, and Explorer installs what you pick.",
  },
  {
    icon: Palette,
    title: "Themes",
    description:
      "Switch between light and dark themes, the desktop's own or ALG's, with a preview of each. Works on KDE Plasma, GNOME and XFCE.",
  },
  {
    icon: Globe,
    title: "Faster mirrors",
    description:
      "Choose the countries near you and Archer ranks their download mirrors. Your old mirror list is kept as a backup.",
  },
  {
    icon: RefreshCw,
    title: "Update System",
    description:
      "One button updates the whole system. If you changed mirrors, Archer downloads fresh package lists first, so you don't have to decide.",
  },
  {
    icon: Monitor,
    title: "Screen resolution and autostart",
    description:
      "Open your desktop's display settings in one click. Archer opens at login; one switch turns that off.",
  },
  {
    icon: ShieldCheck,
    title: "No root needed",
    description:
      "Archer runs as your user. System updates and mirror changes go through a small helper that asks for your password first.",
  },
];

const explorerFeatures: Feature[] = [
  {
    icon: Search,
    title: "Search everything",
    description: "Search the official Arch repositories and the AUR from one search box.",
  },
  {
    icon: Package,
    title: "Install, remove, update",
    description: "Install and remove packages, and see the updates for both repository and AUR packages.",
  },
  {
    icon: FileCode,
    title: "AUR without yay or paru",
    description:
      "Explorer shows you each PKGBUILD to approve, builds the package as your user and installs it. You don't need an AUR helper.",
  },
  {
    icon: RefreshCw,
    title: "No partial upgrades",
    description:
      "If updates are waiting, Explorer tells you and offers to update and install in one step. Installing a package alone would leave the system half updated, which Arch does not support.",
  },
  {
    icon: Replace,
    title: "Conflicts explained",
    description:
      "When new packages conflict with installed ones, as when you switch NVIDIA driver generations, Explorer lists what it will remove. Nothing is removed until you tick a box to agree.",
  },
  {
    icon: ListChecks,
    title: "System checks at launch",
    description:
      "Explorer checks the signing keys, the package database lock, the age of the package lists and the mirrors. When something is wrong, it offers a one-click fix.",
  },
  {
    icon: TriangleAlert,
    title: "Errors in plain language",
    description:
      "When something fails, Explorer says why in one sentence and offers a fix when there is a safe one.",
  },
  {
    icon: Terminal,
    title: "Real progress and logs",
    description: "See pacman's real progress, and copy or save the full log of the last operation.",
  },
  {
    icon: Settings,
    title: "Repositories",
    description: "Turn on multilib, ALG's own repositories and Chaotic-AUR from the Settings tab.",
  },
  {
    icon: ShieldCheck,
    title: "Never runs as root",
    description:
      "Explorer runs as your user. A small helper does the work that needs root, and only after you enter your password.",
  },
];

function DotGrid({ id }: { id: string }) {
  return (
    <div className="absolute inset-0 z-0">
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={id} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="rgba(249,115,22,0.1)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}

function FeatureCards({ features }: { features: Feature[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {features.map((feature, index) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
          className="p-6 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-xs border border-orange-200/50 dark:border-orange-800/50 hover:shadow-lg transition-shadow duration-300"
        >
          <div className="w-12 h-12 mb-4 rounded-lg bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center">
            <feature.icon className="w-6 h-6 text-orange-600 dark:text-orange-400" />
          </div>
          <h3 className="text-xl font-semibold mb-2 bg-clip-text text-transparent bg-linear-to-r from-orange-500 to-orange-700 dark:from-orange-400 dark:to-orange-300">
            {feature.title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
        </motion.div>
      ))}
    </div>
  );
}

function AppSection({
  id,
  name,
  tagline,
  intro,
  shots,
  features,
  repo,
  alt,
}: {
  id: string;
  name: string;
  tagline: string;
  intro: string[];
  shots: Screenshot[];
  features: Feature[];
  repo: string;
  alt?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative py-16 md:py-24 scroll-mt-20 overflow-hidden bg-linear-to-br ${
        alt
          ? "from-orange-100 to-orange-50 dark:from-[#09090B] dark:to-[#0b0b10]"
          : "from-orange-50 to-orange-100 dark:from-[#0b0b10] dark:to-[#09090B]"
      }`}
    >
      <DotGrid id={`dotPattern-${id}`} />

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-2 bg-clip-text text-transparent bg-linear-to-r from-orange-500 to-orange-700 dark:from-orange-400 dark:to-orange-300">
            {name}
          </h2>
          <p className="text-lg md:text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">{tagline}</p>
          {intro.map((paragraph) => (
            <p key={paragraph} className="text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-3">
              {paragraph}
            </p>
          ))}
          <a
            href={repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 px-6 py-2 rounded-full border border-orange-300 dark:border-orange-700 text-orange-700 dark:text-orange-300 font-semibold hover:bg-orange-100 dark:hover:bg-gray-800 transition-colors duration-300"
          >
            Source code on GitHub
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>

        <div className="max-w-4xl mx-auto mb-16">
          <ScreenshotSwitcher shots={shots} label={name} />
        </div>

        <FeatureCards features={features} />
      </div>
    </section>
  );
}

const AppsPage = () => {
  return (
    <div className="relative">
      <div className="relative pt-36 pb-12 bg-linear-to-br from-orange-50 to-orange-100 dark:from-[#0b0b10] dark:to-[#09090B] overflow-hidden">
        <DotGrid id="dotPatternAppsHeader" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-linear-to-r from-orange-500 to-orange-700 dark:from-orange-400 dark:to-orange-300">
            ALG&apos;s own apps
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
            Every ALG edition comes with two apps made by the ALG team. Archer helps you install and set up the
            system. Explorer installs, removes and updates your software.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="#archer"
              className="px-8 py-3 bg-orange-500 text-white rounded-full font-semibold shadow-lg hover:bg-orange-600 transition-all duration-300 hover:scale-105"
            >
              Archer
            </Link>
            <Link
              href="#explorer"
              className="px-8 py-3 bg-white/50 dark:bg-gray-800/50 text-gray-800 dark:text-gray-100 border border-orange-300 dark:border-orange-700 rounded-full font-semibold shadow-lg hover:bg-orange-100 dark:hover:bg-gray-700 transition-all duration-300 hover:scale-105"
            >
              Explorer
            </Link>
          </div>
        </div>
      </div>

      <AppSection
        id="archer"
        name="Archer"
        tagline="The welcome app"
        intro={[
          "Archer opens at login, on the live ISO and on your new system. It starts the installer, then helps you set up the installed system: drivers, themes, mirrors and updates.",
          "It used to be called alg-welcome.",
        ]}
        shots={archerShots}
        features={archerFeatures}
        repo="https://github.com/arch-linux-gui/archer"
        alt
      />

      <AppSection
        id="explorer"
        name="Explorer"
        tagline="The app store"
        intro={[
          "Explorer is where you find, install, remove and update software, from the official Arch repositories and from the AUR, without typing commands.",
          "It checks for common problems before you start and explains errors in plain words. It used to be called ALG App Store.",
        ]}
        shots={explorerShots}
        features={explorerFeatures}
        repo="https://github.com/arch-linux-gui/explorer"
      />
    </div>
  );
};

export default AppsPage;
