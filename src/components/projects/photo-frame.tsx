import { useState } from "react";
import { cn } from "@/lib/utils";
import { AspectRatio } from "@/components/ui/aspect-ratio";

type PhotoFrameProps = {
  src: string;
  alt: string;
  showsWholeImage?: boolean;
};

export function PhotoFrame({
  src,
  alt,
  showsWholeImage = false,
}: PhotoFrameProps) {
  const [isPortrait, setIsPortrait] = useState(false);
  const fitsWholeImage = showsWholeImage || isPortrait;

  return (
    <AspectRatio ratio={16 / 10} className="overflow-hidden">
      <span
        aria-hidden="true"
        style={{ backgroundImage: `url("${src}")` }}
        className="absolute -inset-6 bg-cover bg-center blur-lg brightness-60"
      />
      <img
        src={src}
        alt={alt}
        onLoad={(event) =>
          setIsPortrait(
            event.currentTarget.naturalHeight >
              event.currentTarget.naturalWidth,
          )
        }
        className={cn(
          "absolute inset-0 size-full",
          fitsWholeImage ? "object-contain" : "object-cover object-top",
        )}
      />
    </AspectRatio>
  );
}
