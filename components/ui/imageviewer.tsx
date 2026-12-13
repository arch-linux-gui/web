import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogClose,
  DialogImage,
  DialogContainer,
} from "./dialog";
import { XIcon } from "lucide-react";

type DialogBasicImageProps = {
  img: string;
  width: number;
  height: number;
  caption: string;
};

export function DialogBasicImage({ img, width, height, caption }: DialogBasicImageProps) {
  return (
    <Dialog
      transition={{
        duration: 0.3,
        ease: "easeInOut",
      }}
    >
      <DialogTrigger>
        <div className="relative w-[260px] sm:w-[320px] md:w-[420px] lg:w-[560px] aspect-video">
          <DialogImage
            src={img}
            alt={caption}
            className="absolute inset-0 h-full w-full rounded-[4px] object-cover hover:cursor-zoom-in"
          />
        </div>
      </DialogTrigger>
      <DialogContainer>
        <DialogContent className="relative">
          <DialogImage
            src={img}
            alt={caption}
            className="h-auto max-h-[90vh] w-[min(95vw,var(--img-width))] rounded-[4px] object-contain"
            style={{ aspectRatio: `${width} / ${height}`, "--img-width": `${width}px` } as React.CSSProperties}
          />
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
