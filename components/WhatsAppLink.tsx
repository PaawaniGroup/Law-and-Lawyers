import { site } from "@/content/site";

/** A monoline WhatsApp mark (speech bubble with a handset), in the same drawing style as the glyphs. */
export function WhatsAppIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`flex-none ${className}`}
      aria-hidden="true"
      focusable="false"
      style={{ minWidth: size }}
    >
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
      <path d="M9 8.3c.3 2.9 2.8 5.4 5.7 5.7l1.2-1.3-2-1-1 .7a5 5 0 0 1-2.2-2.2l.7-1-1-2Z" />
    </svg>
  );
}

/**
 * Opens a WhatsApp chat with the firm's number (https://wa.me/91...).
 *  - "icon": a 44px icon button (header).
 *  - "text": the icon followed by the number (footer, contact page, menu).
 */
export function WhatsAppLink({
  variant = "text",
  label = site.contact.phoneDisplay,
  className = "",
}: {
  variant?: "icon" | "text";
  label?: string;
  className?: string;
}) {
  const aria = `Message the firm on WhatsApp, ${site.contact.phoneDisplay} (opens WhatsApp in a new tab)`;
  if (variant === "icon") {
    return (
      <a
        href={site.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={aria}
        title="WhatsApp"
        className={`inline-flex h-11 w-11 items-center justify-center border border-current ${className}`}
      >
        <WhatsAppIcon size={22} />
      </a>
    );
  }
  return (
    <a
      href={site.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={aria}
      className={`link inline-flex items-center gap-2 ${className}`}
    >
      <WhatsAppIcon size={18} />
      <span className="tnum">{label}</span>
    </a>
  );
}
