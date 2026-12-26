import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogClose,
  DialogImage,
  DialogContainer,
} from "./dialog";
import { XIcon } from "lucide-react";

export type GalleryImage = {
  /** Full-size image, shown in the lightbox. */
  img: string;
  width: number;
  height: number;
  /** Small image (about 640px wide) shown in the gallery strip. */
  thumb: string;
  thumbWidth: number;
  thumbHeight: number;
  alt: string;
  caption: string;
};

export function DialogBasicImage({
  img,
  width,
  height,
  thumb,
  thumbWidth,
  thumbHeight,
  alt,
  caption,
}: GalleryImage) {
  return (
    <Dialog
      transition={{
        duration: 0.3,
        ease: "easeInOut",
      }}
    >
      <DialogTrigger>
        <figure className="w-[260px] sm:w-[320px] md:w-[420px] lg:w-[560px]">
          <div className="relative aspect-video">
            <DialogImage
              src={thumb}
              alt={alt}
              width={thumbWidth}
              height={thumbHeight}
              loading="lazy"
              className="absolute inset-0 h-full w-full rounded-[4px] object-cover object-top hover:cursor-zoom-in"
            />
          </div>
          <figcaption className="mt-2 text-left text-sm text-gray-700 dark:text-gray-300">{caption}</figcaption>
        </figure>
      </DialogTrigger>
      <DialogContainer>
        <DialogContent className="relative flex flex-col items-center">
          <DialogImage
            src={img}
            alt={alt}
            width={width}
            height={height}
            className="h-auto max-h-[85vh] w-[min(95vw,var(--img-width))] rounded-[4px] object-contain"
            style={{ aspectRatio: `${width} / ${height}`, "--img-width": `${width}px` } as React.CSSProperties}
          />
          <p className="mt-3 max-w-[95vw] rounded-sm bg-black/60 px-3 py-1 text-center text-sm text-white">{caption}</p>
        </DialogContent>
        <DialogClose
          className="fixed right-6 top-6 h-fit w-fit rounded-full bg-white p-1"
          variants={{
            initial: { opacity: 0 },
            animate: {
              opacity: 1,
              transition: { delay: 0.3, duration: 0.1 },
            },
            exit: { opacity: 0, transition: { duration: 0 } },
          }}
        >
          <XIcon className="h-5 w-5 text-zinc-500" />
        </DialogClose>
      </DialogContainer>
    </Dialog>
  );
}
