"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Sparkles, MessageCircle, Lock, ShieldCheck, Star } from "lucide-react";
import Starfield from "./Starfield";
import { useModals } from "./ModalProvider";

// U+FE0E forces text (not emoji) presentation
const ZODIAC = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"].map((z) => z + "︎");

export default function Hero() {
  const { openSignup } = useModals();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 20, mass: 0.4 });

  // Parallax layers — each moves at a different rate for depth
  const yStars = useTransform(p, [0, 1], ["0%", "20%"]);
  const yOrb = useTransform(p, [0, 1], ["0%", "45%"]);
  const scaleOrb = useTransform(p, [0, 1], [1, 1.25]);
  const yPlanetA = useTransform(p, [0, 1], ["0%", "-120%"]);
  const yPlanetB = useTransform(p, [0, 1], ["0%", "-60%"]);
  const yText = useTransform(p, [0, 1], ["0%", "60%"]);
  const fade = useTransform(p, [0, 0.7], [1, 0]);
  const rotWheel = useTransform(p, [0, 1], [0, 90]);

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32">
      {/* Layer 0: nebula wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(255,107,0,0.18),transparent_60%),radial-gradient(ellipse_50%_40%_at_85%_80%,rgba(245,185,66,0.10),transparent_70%),radial-gradient(ellipse_60%_50%_at_10%_70%,rgba(120,60,255,0.08),transparent_70%)]" />

      {/* Layer 1: stars */}
      <motion.div style={{ y: yStars }} className="absolute inset-0">
        <Starfield />
      </motion.div>

      {/* Layer 2: glowing orb + zodiac wheel */}
      {/* Centering lives on the outer div; framer's transform on the inner one would override Tailwind translate */}
      <div className="pointer-events-none absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2">
      <motion.div style={{ y: yOrb, scale: scaleOrb }}>
        <div className="relative h-[640px] w-[640px] sm:h-[820px] sm:w-[820px]">
          <div className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle_at_40%_35%,#FFD49A_0%,#FF8A3D_18%,#FF6B00_35%,#7A2600_65%,transparent_72%)] opacity-60 blur-[2px]" />
          <div className="absolute inset-[18%] rounded-full shadow-[0_0_220px_40px_rgba(255,107,0,0.35)]" />
          <motion.div style={{ rotate: rotWheel }} className="absolute inset-0">
            <div className="absolute inset-0 animate-spin-slower rounded-full border border-gold/15">
              {ZODIAC.map((z, i) => {
                const a = ((i * 30 - 90) * Math.PI) / 180;
                return (
                  <span
                    key={z}
                    className="absolute -translate-x-1/2 -translate-y-1/2 font-serif text-xl text-gold/45 sm:text-2xl"
                    style={{ left: `${(50 + 46 * Math.cos(a)).toFixed(2)}%`, top: `${(50 + 46 * Math.sin(a)).toFixed(2)}%` }}
                  >
                    {z}
                  </span>
                );
              })}
            </div>
            <div className="absolute inset-[8%] animate-spin-slow rounded-full border border-dashed border-saffron/20 [animation-direction:reverse]" />
            <div className="absolute inset-[14%] rounded-full border border-white/5" />
          </motion.div>
        </div>
      </motion.div>
      </div>

      {/* Layer 3: floating planets */}
      <motion.div style={{ y: yPlanetA }} className="pointer-events-none absolute right-[8%] top-[18%] hidden md:block">
        <div className="h-24 w-24 animate-float rounded-full bg-[radial-gradient(circle_at_30%_30%,#FCD98A,#B8862B_60%,#3a2500)] shadow-[0_0_60px_rgba(245,185,66,0.35)]" />
      </motion.div>
      <motion.div style={{ y: yPlanetB }} className="pointer-events-none absolute bottom-[18%] left-[7%] hidden md:block">
        <div className="relative h-14 w-14 animate-float rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFB070,#E85D04_55%,#3a1200)] [animation-delay:-2s]">
          <div className="absolute left-1/2 top-1/2 h-[6px] w-28 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-full border border-gold/40" />
        </div>
      </motion.div>
      <div className="pointer-events-none absolute left-[18%] top-[26%] h-2 w-2 animate-float rounded-full bg-gold-soft shadow-[0_0_14px_#FCD98A]" />
      <div className="pointer-events-none absolute right-[22%] bottom-[30%] h-1.5 w-1.5 animate-float rounded-full bg-saffron-glow shadow-[0_0_12px_#FF8A3D] [animation-delay:-3s]" />

      {/* Layer 4: content */}
      <motion.div style={{ y: yText, opacity: fade }} className="container-x relative z-10 text-center">
        <motion.span initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="eyebrow">
          <Lock className="h-3 w-3" /> Invite-only · Limited seats per cycle
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-7 max-w-5xl font-serif text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-[5.75rem]"
        >
          Your destiny, <br className="hidden sm:block" />
          <span className="text-gradient italic">decoded by the cosmos.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg"
        >
          The invite-only spiritual &amp; cosmic guidance platform. Ancient Vedic Jyotish and a private circle of master
          astrologers who have studied the sky for generations — all aligned to your exact moment of birth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <button onClick={openSignup} className="btn-primary group !px-8 !py-4 text-base">
            <Sparkles className="h-4 w-4 transition group-hover:rotate-12" /> Request Your Invite
          </button>
          <a href="#chat" className="btn-ghost !px-8 !py-4 text-base">
            <MessageCircle className="h-4 w-4" /> Try a Free Consultation
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-white/50"
        >
          <span className="flex items-center gap-1.5">
            <span className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
              ))}
            </span>
            4.9 from 2.1L reviews
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-saffron-soft" /> End-to-end encrypted sessions
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> 312 astrologers online
          </span>
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-obsidian" />
    </section>
  );
}
