"use client";

import { motion } from "framer-motion";
import { Brain, Orbit, Users, ShieldCheck, Moon, Gem } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";

const FEATURES = [
  { icon: Orbit, title: "Precision natal charts", body: "Your kundli computed to the arc-second from date, time and place of birth — Lahiri sidereal, all 16 divisional charts." },
  { icon: Brain, title: "Rooted in the classics", body: "Our astrologers draw on Brihat Parashara Hora Shastra, Jataka Parijata and Phaladeepika, always read against your own chart." },
  { icon: Users, title: "Master astrologers, curated", body: "Every guide is interviewed, tested on blind charts and reviewed monthly. Fewer than 2.5% of applicants are accepted." },
  { icon: Moon, title: "Live transit alerts", body: "Personal nudges when Saturn, Rahu or Jupiter shift through your houses — with timely, practical remedies." },
  { icon: ShieldCheck, title: "Private by design", body: "Encrypted sessions, no ads, never sold. Your birth data is yours — delete it any time with one tap." },
  { icon: Gem, title: "Remedies that fit your life", body: "Mantras, colours, fasting days and seva matched to your chart, never fear-based upselling of gemstones." },
];

export default function Features() {
  return (
    <section className="relative py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why astrootalkie"
          title={
            <>
              Ancient wisdom, <span className="text-gradient italic">personal guidance</span>
            </>
          }
          sub="A private sanctum where five-thousand-year-old Jyotish meets genuinely personal, unhurried guidance."
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6 }}
                className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-8 transition hover:border-saffron/40"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(400px_circle_at_0%_0%,rgba(255,107,0,0.12),transparent_60%)] opacity-0 transition group-hover:opacity-100" />
                <div className="relative mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-saffron/10 ring-1 ring-saffron/30">
                  <f.icon className="h-6 w-6 text-saffron-soft" />
                </div>
                <h3 className="relative font-serif text-2xl font-semibold text-white">{f.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-white/60">{f.body}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
