"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { SITE } from "@/lib/content";
import { EASE } from "@/lib/motion";

/** Pages where a sales chat button would be noise. */
const HIDDEN = /^\/(admin|careers|privacy|terms)(\/|$)/;

/**
 * WhatsApp chat button, rendered in the bottom-right dock beside back-to-top
 * (see ScrollToTop). Same square, size and shadow as that button. The
 * pre-filled message names the page the visitor was reading, so the team
 * knows what they're asking about. Clicks are tracked as `whatsapp_click` by
 * the site-wide listener in components/analytics.
 */
export function WhatsAppButton() {
  const pathname = usePathname() || "/";
  const [title, setTitle] = useState("");

  // document.title settles after navigation; read it once the page has rendered.
  useEffect(() => {
    const t = window.setTimeout(() => setTitle(document.title.replace(/\s*[·|]\s*Creative Monk\s*$/, "")), 300);
    return () => window.clearTimeout(t);
  }, [pathname]);

  if (HIDDEN.test(pathname)) return null;

  const number = SITE.whatsapp.replace(/^https?:\/\/wa\.me\//, "");
  const text =
    pathname === "/" || !title
      ? "Hi Creative Monk, I'd like to talk about growing my business."
      : `Hi Creative Monk, I'm looking at "${title}" on your website and would like to know more.`;

  return (
    <motion.a
      layout
      transition={{ duration: 0.25, ease: EASE.outQuart }}
      href={`https://wa.me/${number}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      data-track-area="whatsapp-float"
      className="group flex size-12 items-center justify-center bg-[#25D366] text-white shadow-[0_8px_30px_-8px_rgba(0,0,0,0.6)] transition-colors hover:bg-[#1ebe5a]"
    >
      <svg viewBox="0 0 24 24" aria-hidden className="size-6 fill-current transition-transform duration-300 group-hover:scale-110">
        <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47a9.4 9.4 0 0 1 6.7 2.78 9.4 9.4 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46zm8.06-17.53A11.33 11.33 0 0 0 12.04.63C5.76.63.65 5.74.65 12.02c0 2 .53 3.96 1.52 5.69L.55 23.6l6.04-1.58a11.36 11.36 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05z" />
      </svg>
    </motion.a>
  );
}
