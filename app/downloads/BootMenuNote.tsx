import React from "react";
import { Cpu } from "lucide-react";

const entries = [
  {
    label: "Open-source graphics drivers (nouveau)",
    menu: "First entry, selected by default",
    boots:
      "Boots with the open-source drivers: nouveau on NVIDIA cards, the usual kernel drivers on Intel and AMD graphics. Pick it on machines without an NVIDIA card, in virtual machines, and for NVIDIA cards older than GTX 16 / RTX 20.",
    keeps: "After installing, NVIDIA's driver is removed and the system keeps using the open-source drivers.",
  },
  {
    label: "NVIDIA drivers (GTX 16 / RTX 20 and newer)",
    menu: "Second entry",
    boots:
      "Boots with NVIDIA's open kernel driver (nvidia-open), which supports GeForce GTX 16 / RTX 20 series cards and newer.",
    keeps:
      "After installing, NVIDIA's driver is kept if your card supports it; otherwise it is removed and the system uses nouveau.",
  },
];

export default function BootMenuNote() {
  return (
    <section
      id="boot-menu"
      className="bg-linear-to-br from-orange-50 to-orange-100 dark:from-[#0b0b10] dark:to-[#09090B] px-6 pt-8 pb-8 sm:px-12 md:px-20 md:pt-0 md:pb-12 lg:px-28"
    >
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-orange-200 dark:border-orange-800/50">
        <h2 className="mb-2 text-2xl font-bold md:text-3xl bg-clip-text text-transparent bg-linear-to-r from-orange-500 to-orange-700 dark:from-orange-400 dark:to-orange-300">
          Which boot menu entry should I pick?
        </h2>
        <p className="mb-4 text-gray-700 dark:text-gray-300">
          The live USB has two entries for starting ALG. They differ only in the graphics driver, and
          the installer uses your choice to decide which drivers the installed system keeps.
        </p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {entries.map((entry) => (
            <div
              key={entry.label}
              className="p-4 rounded-lg bg-orange-50/60 dark:bg-gray-900/60 border border-orange-200/70 dark:border-orange-800/50"
            >
              <div className="flex items-center gap-2 mb-1">
                <Cpu className="w-4 h-4 shrink-0 text-orange-600 dark:text-orange-400" />
                <h3 className="font-semibold text-gray-800 dark:text-gray-100">{entry.label}</h3>
              </div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-orange-700 dark:text-orange-400">
                {entry.menu}
              </p>
              <p className="mb-2 text-sm text-gray-700 dark:text-gray-300">{entry.boots}</p>
              <p className="text-sm text-gray-700 dark:text-gray-300">{entry.keeps}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
          With either entry, the installer also removes the CPU microcode package for the other CPU vendor
          (Intel or AMD). You can add NVIDIA&apos;s driver, including legacy versions for older cards, later from
          the &ldquo;Hardware and Drivers&rdquo; page in Archer, the welcome app.
        </p>
      </div>
    </section>
  );
}
