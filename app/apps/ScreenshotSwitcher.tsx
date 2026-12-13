"use client";

import Image from "next/image";
import { useState } from "react";
import { XIcon } from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogClose,
  DialogContainer,
} from "@/components/ui/dialog";

export type Screenshot = {
  // Shown in light mode, or always when there is no darkSrc.
  src: string;
  // Shown in dark mode instead of src.
  darkSrc?: string;
  width: number;
  height: number;
  alt: string;
  // Short name for the switcher button.
  label: string;
  caption: string;
};

// A light and a dark screenshot; CSS shows the one matching the site's theme.
function ThemedScreenshot({
  shot,
  className,
  sizes,
}: {
  shot: Screenshot;
  className: string;
  sizes: string;
}) {
  if (!shot.darkSrc) {
    return (
      <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} className={className} />
    );
  }
  return (
    <>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        className={`${className} dark:hidden`}
      />
      <Image
        src={shot.darkSrc}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        sizes={sizes}
        className={`${className} hidden dark:block`}
      />
    </>
  );
}

export function ScreenshotSwitcher({ shots, label }: { shots: Screenshot[]; label: string }) {
  const [active, setActive] = useState(0);
  const shot = shots[active];

  return (
    <div className="w-full">
      <div className="flex flex-wrap justify-center gap-2 mb-4" role="group" aria-label={`${label} screenshots`}>
        {shots.map((s, index) => (
          <button
            key={s.src}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
              index === active
                ? "bg-orange-500 text-white shadow-lg"
                : "bg-white/50 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300 border border-orange-200/50 dark:border-orange-800/50 hover:bg-orange-100 dark:hover:bg-gray-700"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* key resets the dialog when another screenshot is selected */}
      <Dialog key={shot.src} transition={{ duration: 0.3, ease: "easeInOut" }}>
        <DialogTrigger className="rounded-2xl overflow-hidden shadow-2xl bg-white dark:bg-gray-800 p-2 border border-orange-200/50 dark:border-orange-800/50">
          <div className="flex justify-center items-center h-[300px] sm:h-[420px] lg:h-[520px] hover:cursor-zoom-in">
            <ThemedScreenshot
              shot={shot}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="max-h-full w-auto h-auto max-w-full object-contain rounded-lg"
            />
          </div>
        </DialogTrigger>
        <DialogContainer>
          <DialogContent className="relative max-w-[95vw]">
            <ThemedScreenshot
              shot={shot}
              sizes="95vw"
              className="h-auto w-auto max-h-[90vh] max-w-[95vw] rounded-[4px] object-contain"
            />
          </DialogContent>
          <DialogClose
            className="fixed right-6 top-6 h-fit w-fit rounded-full bg-white p-1"
            variants={{
              initial: { opacity: 0 },
              animate: { opacity: 1, transition: { delay: 0.3, duration: 0.1 } },
              exit: { opacity: 0, transition: { duration: 0 } },
            }}
          >
            <XIcon className="h-5 w-5 text-zinc-500" />
          </DialogClose>
        </DialogContainer>
      </Dialog>

      <p className="mt-4 text-center text-sm md:text-base text-gray-600 dark:text-gray-400">
        {shot.caption} <span className="text-gray-400 dark:text-gray-500">(click to enlarge)</span>
      </p>
    </div>
  );
}
