"use client";

import { MessageCircle, Zap, Lock, Brain } from "lucide-react";
import AIChatDemo from "./AIChatDemo";
import { Reveal } from "./Reveal";
import { site } from "@/lib/site";

export default function ChatSection() {
  return (
    <section id="chat" className="relative scroll-mt-20 py-28 sm:py-36">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_50%_at_70%_50%,rgba(255,107,0,0.12),transparent_70%)]" />
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.15fr]">
        <Reveal>
          <span className="eyebrow">
            <MessageCircle className="h-3 w-3" /> Free · No signup
          </span>
          <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Try a <span className="text-gradient italic">{site.chatMinutes}-minute</span> free consultation
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/60 sm:text-lg">
            Meet Acharya Vedanshi, our resident Vedic astrologer. Enter your birth details and receive an instant reading of your Moon
            sign, nakshatra and the energies shaping your path — live, in your own words.
          </p>
          <ul className="mt-8 space-y-4">
            {[
              { icon: Zap, t: "Instant chart casting", d: "Sidereal Moon, Sun & nakshatra computed in your browser session." },
              { icon: Brain, t: "Grounded in classical Jyotish", d: "Readings reference your actual placements, not generic horoscopes." },
              { icon: Lock, t: "Private by default", d: "Demo chats aren't stored. Nothing is shared." },
            ].map(({ icon: Icon, t, d }) => (
              <li key={t} className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron/10 ring-1 ring-saffron/30">
                  <Icon className="h-5 w-5 text-saffron-soft" />
                </div>
                <div>
                  <div className="font-semibold text-white">{t}</div>
                  <div className="text-sm text-white/55">{d}</div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.15}>
          <AIChatDemo />
        </Reveal>
      </div>
    </section>
  );
}
