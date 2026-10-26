"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CalendarHeart, ScrollText, UserCheck, Sparkles } from "lucide-react";
import { SectionHeading, Reveal } from "./Reveal";

const STEPS = [
  { icon: CalendarHeart, title: "Share your moment of birth", body: "Date, time and place — the three coordinates of your cosmic fingerprint." },
  { icon: ScrollText, title: "Your chart is cast & read", body: "Planetary positions, nakshatras, dashas and yogas are mapped and interpreted for you." },
  { icon: UserCheck, title: "A senior astrologer reviews", body: "For invited members, a senior master validates the reading and adds deeper nuance." },
  { icon: Sparkles, title: "Guidance, on your terms", body: "Chat, call or video. Ask about love, career, wealth — with remedies tuned to you." },
];

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const line = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="how" className="relative py-28 sm:py-36">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_40%_at_20%_50%,rgba(245,185,66,0.06),transparent)]" />
      <div className="container-x">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From stardust to <span className="text-gradient italic">clarity</span>
            </>
          }
        />
        <div ref={ref} className="relative mx-auto mt-16 max-w-3xl">
          <div className="absolute left-6 top-0 h-full w-px bg-white/10 sm:left-1/2" />
          <motion.div style={{ height: line }} className="absolute left-6 top-0 w-px bg-gradient-to-b from-gold via-saffron to-saffron-deep shadow-glow sm:left-1/2" />
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={0.05} className={`relative mb-14 flex items-start gap-6 last:mb-0 sm:w-1/2 ${i % 2 ? "sm:ml-auto sm:pl-12" : "sm:flex-row-reverse sm:pr-12 sm:text-right"}`}>
              <div className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-saffron/40 bg-obsidian-800 shadow-glow sm:absolute sm:top-0 ${i % 2 ? "sm:-left-6" : "sm:-right-6"}`}>
                <s.icon className="h-5 w-5 text-saffron-soft" />
              </div>
              <div className="glass rounded-2xl p-6 sm:flex-1">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-saffron-glow">Step {i + 1}</div>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
