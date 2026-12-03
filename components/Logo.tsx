import Image from "next/image";
import { site } from "@/content/site";
import { Seal } from "./Seal";

/**
 * The firm's logo mark. If the firm's official logo file is set in content/site.ts (`logo`), it is used.
 * Until then the L&L seal (drawn for this site) stands in, so the mark is never missing.
 * Decorative when shown beside the wordmark; pass `decorative={false}` where it stands alone.
 */
export function Logo({
  size = 56,
  className = "",
  decorative = true,
}: {
  size?: number;
  className?: string;
  decorative?: boolean;
}) {
  const logo = site.logo;
  if (logo) {
    return (
      <Image
        src={logo.src}
        alt={decorative ? "" : logo.alt}
        width={Math.round((logo.width / logo.height) * size)}
        height={size}
        priority
        className={`block w-auto flex-none ${className}`}
        style={{ height: size, width: "auto" }}
      />
    );
  }
  return <Seal size={size} className={`flex-none text-evergreen ${className}`} decorative={decorative} />;
}
