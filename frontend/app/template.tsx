"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE } from "@/lib/motion";

/** True until the first page has mounted in this browser tab. */
let firstLoad = true;

/**
 * Re-mounts per route → a page transition: content rises + fades while an
 * orange-edged dark panel wipes away upward. Reduced-motion → quiet fade only.
 *
 * Not on the first page load: the server-rendered page shows immediately.
 * Hiding it until JavaScript ran the wipe put mobile LCP at 6 to 9 seconds
 * for every visitor arriving from Google. Transitions apply to in-site
 * navigation only.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion() ?? false;
  // Read once per mount: false during SSR and hydration of the first page.
  const [animate] = useState(() => !firstLoad);
  useEffect(() => {
    firstLoad = false;
  }, []);

  if (!animate) return <>{children}</>;

  if (reduce) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
        {children}
      </motion.div>
    );
  }

  return (
    <>
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.6, ease: EASE.inOutQuart }}
        style={{ transformOrigin: "top" }}
        className="pointer-events-none fixed inset-0 z-[9998] bg-dark"
      >
        <span className="absolute bottom-0 left-0 h-1 w-full bg-orange" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE.outQuart, delay: 0.12 }}
      >
        {children}
      </motion.div>
    </>
  );
}
