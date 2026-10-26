"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Smartphone, Monitor, Download, Bell, WifiOff, Zap, CheckCircle2 } from "lucide-react";
import { usePWAInstall } from "./usePWAInstall";
import { Reveal } from "./Reveal";
import CosmicAvatar from "./CosmicAvatar";

export default function InstallSection() {
  const { canInstall, installed, isIOS, install } = usePWAInstall();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yPhone = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const yDesk = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section id="app" ref={ref} className="relative scroll-mt-20 overflow-hidden py-28 sm:py-36">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-saffron/20 via-obsidian-800 to-obsidian-800 p-8 sm:p-14">
          <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-saffron/25 blur-[100px]" />
          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <span className="eyebrow">
                <Smartphone className="h-3 w-3" /> Web app · iOS · Android · Desktop
              </span>
              <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
                The cosmos, <span className="text-gradient italic">in your pocket</span>
              </h2>
              <p className="mt-4 max-w-md text-white/60">
                Install astrootalkie in one tap — no app store needed. Works on every device, launches instantly and keeps
                your daily panchang available even offline.
              </p>
              <ul className="mt-6 grid gap-3 text-sm text-white/75 sm:grid-cols-2">
                {[
                  [Zap, "Launches in under a second"],
                  [Bell, "Personal transit alerts"],
                  [WifiOff, "Offline daily panchang"],
                  [Monitor, "Syncs across devices"],
                ].map(([Icon, t]) => {
                  const I = Icon as React.ElementType;
                  return (
                    <li key={t as string} className="flex items-center gap-2">
                      <I className="h-4 w-4 text-saffron-soft" /> {t as string}
                    </li>
                  );
                })}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {installed ? (
                  <span className="btn-ghost cursor-default">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Installed
                  </span>
                ) : canInstall ? (
                  <button onClick={install} className="btn-primary">
                    <Download className="h-4 w-4" /> Install web app
                  </button>
                ) : (
                  <div className="glass rounded-2xl px-4 py-3 text-xs leading-relaxed text-white/65">
                    {isIOS ? (
                      <>
                        On iPhone: tap <b className="text-white">Share</b> → <b className="text-white">Add to Home Screen</b>
                      </>
                    ) : (
                      <>
                        In Chrome/Edge: click the <b className="text-white">install icon</b> in the address bar, or menu →{" "}
                        <b className="text-white">Install astrootalkie</b>
                      </>
                    )}
                  </div>
                )}
              </div>
            </Reveal>

            <div className="relative h-[420px]">
              {/* Desktop mock */}
              <motion.div style={{ y: yDesk }} className="absolute right-0 top-6 hidden w-[88%] rounded-2xl border border-white/10 bg-obsidian-900/90 p-3 shadow-2xl sm:block">
                <div className="mb-3 flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2 h-40 rounded-xl bg-[radial-gradient(circle_at_50%_60%,rgba(255,107,0,0.45),transparent_60%)] ring-1 ring-white/5" />
                  <div className="space-y-2">
                    <div className="h-12 rounded-lg bg-white/5" />
                    <div className="h-12 rounded-lg bg-white/5" />
                    <div className="h-12 rounded-lg bg-saffron/20" />
                  </div>
                  <div className="col-span-3 h-16 rounded-lg bg-white/[0.04]" />
                </div>
              </motion.div>
              {/* Phone mock */}
              <motion.div style={{ y: yPhone }} className="absolute bottom-0 left-4 w-[200px] rounded-[34px] border-[6px] border-obsidian-600 bg-obsidian-900 p-3 shadow-[0_30px_80px_-10px_rgba(255,107,0,0.45)] sm:left-0">
                <div className="mx-auto mb-3 h-4 w-16 rounded-full bg-obsidian-600" />
                <div className="flex items-center gap-2">
                  <CosmicAvatar seed={3} name="Acharya Vedanshi" size={28} />
                  <div className="text-[10px] font-semibold text-white">Acharya Vedanshi</div>
                </div>
                <div className="mt-3 space-y-2 text-[9px] leading-snug">
                  <div className="rounded-xl rounded-bl-sm bg-white/5 p-2 text-white/80">Your Moon in Rohini blesses you with charm and patience…</div>
                  <div className="ml-auto w-3/4 rounded-xl rounded-br-sm bg-saffron-gradient p-2 text-white">What about my career?</div>
                  <div className="rounded-xl rounded-bl-sm bg-white/5 p-2 text-white/80">Jupiter's transit favours growth after the 14th…</div>
                </div>
                <div className="mt-4 rounded-xl bg-saffron/20 p-2 text-center text-[9px] font-semibold text-saffron-glow">Today&apos;s panchang ✦</div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
