import Image from "next/image";
import type { Photo } from "@/content/site";
import type { ReactNode } from "react";
import { Wipe } from "./Reveal";

/** Above-the-fold photos reveal in pure CSS so they never wait for JavaScript; the rest use the scroll reveal. */
function Reveal({ css, children }: { css: boolean; children: ReactNode }) {
  return css ? <div className="wipe-css">{children}</div> : <Wipe>{children}</Wipe>;
}

/** A photograph revealed with a clip-path wipe. Explicit dimensions, so there is no layout shift. */
export function OfficePhoto({
  photo,
  caption,
  ratio = "aspect-[3/2]",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  position = "center",
  className = "",
}: {
  photo: Photo;
  caption?: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <Reveal css={priority}>
        <div className={`relative w-full overflow-hidden border border-rule ${ratio}`}>
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes={sizes}
            priority={priority}
            className="h-full w-full object-cover"
            style={{ objectPosition: position }}
          />
        </div>
      </Reveal>
      {caption && <figcaption className="label label-2 mt-3">{caption}</figcaption>}
    </figure>
  );
}
