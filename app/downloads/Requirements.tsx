import React from "react";
import Link from "next/link";
import { cpuArch, requirements } from "@/lib/requirements";

const tiers = [
  { heading: "Minimum:", tier: requirements.minimum },
  { heading: "Recommended:", tier: requirements.recommended },
];

export default function Requirements() {
  return (
    <section className="bg-linear-to-br from-orange-50 to-orange-100 dark:from-[#0b0b10] dark:to-[#09090B] px-6 pt-36 sm:px-12 md:px-20 md:pb-12 lg:px-28">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border border-orange-200 dark:border-orange-800/50">
          <h2 className="mb-4 text-2xl font-bold text-gray-800 dark:text-gray-100 md:text-3xl">
            Requirements
          </h2>
          {tiers.map(({ heading, tier }, i) => (
            <React.Fragment key={heading}>
              <p className="mb-1 font-semibold text-orange-700 dark:text-orange-400">{heading}</p>
              <ul
                className={`${i === 0 ? "mb-4 " : ""}text-gray-700 dark:text-gray-300 list-disc list-inside`}
              >
                <li>
                  {cpuArch} processor, with at least {tier.cpuCores} CPU cores. (32-bit not supported)
                </li>
                <li>{tier.gpu}.</li>
                <li>At least {tier.ram} RAM.</li>
                <li>At least {tier.storage} HDD/SSD storage.</li>
                <li>{tier.network}.</li>
              </ul>
            </React.Fragment>
          ))}
        </div>
        <div className="bg-linear-to-br from-orange-500 to-orange-600 dark:from-orange-600 dark:to-orange-700 p-6 rounded-lg shadow-lg">
          <h2 className="mb-4 text-2xl font-bold text-white md:text-3xl">
            Installation Instructions
          </h2>
          <h3 className="mb-1 font-semibold text-white">Make Bootable USB:</h3>
          <ul className="mb-4 text-white/95 list-disc list-inside">
            <li>
              To create a bootable USB, follow the step-by-step guides on the{" "}
              <Link href="/tutorials" className="underline underline-offset-2 font-bold text-white hover:text-orange-100">
                Tutorials page
              </Link>
              .
            </li>
          </ul>
          <h3 className="mb-1 font-semibold text-white">Getting Started with ALG installation:</h3>
          <ul className="mb-4 text-white/95 list-disc list-inside">
            <li>
              Insert the USB into your computer and open the BIOS/Boot Menu. The key to open it depends on your
              device.
            </li>
            <li>
              Common keys are F8, F11, F12, or Esc plus a Function key. Press the key repeatedly right after
              turning on your PC.
            </li>
            <li>Use the arrow keys to highlight your USB drive, then press Enter to boot from it.</li>
            <li>
              For the full walkthrough, see the{" "}
              <a
                href="https://docs.arkalinuxgui.org/installation/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 font-bold text-white hover:text-orange-100"
              >
                installation guide
              </a>{" "}
              in the documentation.
            </li>
          </ul>
          <h3 className="mb-1 font-semibold text-white">Selecting the correct graphics driver:</h3>
          <ul className="text-white/95 list-disc list-inside">
            <li>
              If you have an NVIDIA GeForce GTX 16 / RTX 20 series card or newer, pick the second entry, with
              NVIDIA drivers.
            </li>
            <li>For all other systems, keep the first entry, with open-source drivers (just press Enter).</li>
            <li>
              See{" "}
              <a href="#boot-menu" className="underline underline-offset-2 font-bold text-white hover:text-orange-100">
                Which boot menu entry should I pick?
              </a>{" "}
              below for what each entry installs.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
