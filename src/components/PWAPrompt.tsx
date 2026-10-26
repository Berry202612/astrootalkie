"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, X, Share } from "lucide-react";
import { usePWAInstall } from "./usePWAInstall";
import Logo from "./Logo";

const KEY = "astrootalkie:pwa-dismissed";

/** Floating install banner — appears after the visitor has scrolled a little. */
export default function PWAPrompt() {
  const { canInstall, installed, isIOS, install } = usePWAInstall();
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    try {
      setDismissed(localStorage.getItem(KEY) === "1");
    } catch {
      setDismissed(false);
    }
    const onScroll = () => window.scrollY > 900 && setShow(true);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => {
    setDismissed(true);
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
  };

  const visible = show && !dismissed && !installed;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 26 }}
          className="fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[380px]"
        >
          <div className="relative overflow-hidden rounded-2xl border border-saffron/30 bg-obsidian-800/95 p-4 shadow-glow backdrop-blur-xl">
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-saffron/30 blur-3xl" />
            <button onClick={close} className="absolute right-2 top-2 rounded-full p-1.5 text-white/40 hover:text-white" aria-label="Dismiss">
              <X className="h-4 w-4" />
            </button>
            <div className="relative flex items-center gap-3 pr-6">
              <Logo className="pointer-events-none scale-90 [&>span]:hidden" />
              <div className="min-w-0">
                <div className="text-sm font-semibold text-white">Get the astrootalkie app</div>
                <div className="text-xs text-white/55">
                  {isIOS && !canInstall ? (
                    <>
                      Tap <Share className="inline h-3 w-3" /> then “Add to Home Screen”
                    </>
                  ) : (
                    "Instant access, transit alerts, works offline."
                  )}
                </div>
              </div>
            </div>
            {!isIOS || canInstall ? (
              <button
                onClick={async () => {
                  if (canInstall) {
                    if (await install()) close();
                  } else document.getElementById("app")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-primary relative mt-3 w-full !py-2.5"
              >
                <Download className="h-4 w-4" /> {canInstall ? "Install web app" : "How to install"}
              </button>
            ) : null}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
