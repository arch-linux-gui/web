"use client";

import { useScroll } from "@/context/scrollContext";
import { motion, useInView } from "motion/react";
import { Monitor, Package, Rocket, Shield, Zap, Palette, Download, Users, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// 1. Why ALG / Highlights Section
export function WhyALGSection() {
  const { whatsNewRef } = useScroll();
  const isInView = useInView(whatsNewRef, { once: true, amount: 0.2 });

  const highlights = [
    {
      icon: Palette,
      title: "Beautiful & Pre-themed",
      description: "Ready-to-use desktop environments with custom themes that look great out of the box.",
    },
    {
      icon: Shield,
      title: "Powered by Arch",
      description: "Rolling release model with access to AUR and the latest packages from Arch repositories.",
    },
    {
      icon: Monitor,
      title: "Graphical Installer",
      description: "Install Arch Linux without terminal commands using the intuitive Calamares installer.",
    },
    {
      icon: Rocket,
      title: "Archer, the Welcome App",
      description: "Starts the installer, shows your hardware and offers drivers for it, and sets up themes, mirrors and updates.",
    },
    {
      icon: Package,
      title: "Explorer, the App Store",
      description: "Search, install, remove and update software from the Arch repositories and the AUR, without the terminal.",
    },
    {
      icon: Zap,
      title: "Offline Installation",
      description: "Install your system without internet connection - all essential packages included.",
    },
    {
      icon: Users,
      title: "Beginner-Friendly Arch",
      description: "Arch Linux underneath, with graphical tools to install, set up and update it.",
    },
    {
      icon: Download,
      title: "3 Desktop Flavors",
      description: "Choose from KDE Plasma, GNOME, or XFCE based on your preferences and hardware.",
    },
  ];

  return (
    <section
      ref={whatsNewRef}
      className="relative py-16 md:py-24 bg-linear-to-br from-orange-50 to-orange-100 dark:from-[#0b0b10] dark:to-[#09090B] overflow-hidden"
    >
      {/* Dot Grid Pattern */}
      <div className="absolute inset-0 z-0">
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dotPatternWhy" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="rgba(249,115,22,0.1)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotPatternWhy)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-6xl font-bold text-center mb-4 bg-clip-text text-transparent bg-linear-to-r from-orange-500 to-orange-700 dark:from-orange-400 dark:to-orange-300"
        >
          Why Choose ALG?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-center text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto"
        >
          ALG combines the power of Arch Linux with user-friendly tools, making it accessible to everyone while maintaining the flexibility and cutting-edge features that Arch is known for.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {highlights.map((highlight, index) => (
            <motion.div
              key={highlight.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-xs border border-orange-200/50 dark:border-orange-800/50 hover:shadow-lg transition-all duration-300 hover:scale-105"
            >
              <div className="w-12 h-12 mb-4 rounded-lg bg-orange-100 dark:bg-orange-900/50 flex items-center justify-center">
                <highlight.icon className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-100">
                {highlight.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {highlight.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 2. Features Deep Dive Section
export function FeaturesDeepDiveSection() {
  const sectionRef = useScroll().whatsNewRef;
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const features: {
    title: string;
    description: string;
    image: string;
    // Shown instead of image when the site is in dark mode.
    darkImage?: string;
    width: number;
    height: number;
    highlights: string[];
    link?: string;
  }[] = [
    {
      title: "Graphical Installer",
      description: "ALG installs with Calamares, a graphical installer that guides you through every step. Choose your partitions, create your user and set up your system without touching the terminal.",
      image: "/screenshots/installer.webp",
      width: 1396,
      height: 896,
      highlights: ["Automatic partitioning", "Manual partition control", "Offline installation support", "Multi-boot configuration"],
    },
    {
      title: "Archer, the Welcome App",
      description: "Archer opens when you log in. On the live ISO it starts the installer. On your new system it shows your hardware, offers drivers for it, and sets up themes, mirrors and updates.",
      image: "/screenshots/archer-home-light.webp",
      darkImage: "/screenshots/archer-home-dark.webp",
      width: 780,
      height: 579,
      highlights: [
        "Shows which driver each graphics card uses, in plain words",
        "Optional drivers: microcode, NVIDIA, Vulkan, virtual machine tools",
        "Light and dark themes with previews",
        "Mirror ranking by country and one-click system update",
      ],
      link: "/apps#archer",
    },
    {
      title: "Explorer, the App Store",
      description: "Explorer finds, installs, removes and updates software from the official Arch repositories and the AUR. It checks your system for common problems first and explains errors in plain words.",
      image: "/screenshots/explorer-search-dark.webp",
      width: 1280,
      height: 800,
      highlights: [
        "Official repositories and the AUR in one search",
        "AUR builds without yay or paru, after you approve each PKGBUILD",
        "Never does a partial upgrade",
        "One-click fixes for common problems",
      ],
      link: "/apps#explorer",
    },
  ];

  return (
    <section className="relative py-16 md:py-24 bg-linear-to-br from-orange-50 to-orange-100 dark:from-[#0b0b10] dark:to-[#09090B] overflow-hidden">
      {/* Dot Grid Pattern */}
      <div className="absolute inset-0 z-0">
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dotPatternFeatures" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="rgba(249,115,22,0.1)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotPatternFeatures)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-6xl font-bold text-center mb-12 bg-clip-text text-transparent bg-linear-to-r from-orange-500 to-orange-700 dark:from-orange-400 dark:to-orange-300"
        >
          Features that make your life easier
        </motion.h2>

        <div className="space-y-24 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 items-center`}
            >
              <div className="flex-1">
                <h3 className="text-3xl font-bold mb-4 text-gray-800 dark:text-gray-100">
                  {feature.title}
                </h3>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                      <div className="w-2 h-2 mt-2 shrink-0 rounded-full bg-orange-500"></div>
                      {highlight}
                    </li>
                  ))}
                </ul>
                {feature.link && (
                  <Link
                    href={feature.link}
                    className="inline-flex items-center gap-2 mt-6 font-semibold text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 transition-colors duration-300"
                  >
                    Learn more
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
              <div className="flex-1 w-full">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white dark:bg-gray-800 p-2">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    width={feature.width}
                    height={feature.height}
                    className={`w-full h-auto rounded-lg ${feature.darkImage ? "dark:hidden" : ""}`}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {feature.darkImage && (
                    <Image
                      src={feature.darkImage}
                      alt={feature.title}
                      width={feature.width}
                      height={feature.height}
                      className="w-full h-auto rounded-lg hidden dark:block"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
