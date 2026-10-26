"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Heart, Briefcase, Coins, Sparkles, MessageCircle, BadgeCheck, Languages } from "lucide-react";
import CosmicAvatar from "./CosmicAvatar";
import { SectionHeading } from "./Reveal";
import { useModals } from "./ModalProvider";

type Status = "online" | "busy" | "offline";
type Astrologer = {
  name: string;
  title: string;
  specialties: ("Love" | "Career" | "Wealth" | "Marriage" | "Health" | "Spiritual")[];
  rating: number;
  reviews: string;
  exp: number;
  langs: string;
  status: Status;
  free?: boolean; // offers the free 5-minute chat
};

const ASTROLOGERS: Astrologer[] = [
  { name: "Acharya Vedanshi", title: "Vedic · Parashari", specialties: ["Love", "Career", "Wealth"], rating: 4.9, reviews: "1.2L", exp: 26, langs: "Hindi, English", status: "online", free: true },
  { name: "Pt. Raghav Shastri", title: "Vedic · KP System", specialties: ["Career", "Wealth"], rating: 4.9, reviews: "38K", exp: 22, langs: "Hindi, Sanskrit", status: "online" },
  { name: "Dr. Meera Iyer", title: "Nadi · Relationship", specialties: ["Love", "Marriage"], rating: 4.8, reviews: "24K", exp: 15, langs: "Tamil, English", status: "busy" },
  { name: "Guru Anand Joshi", title: "Lal Kitab · Remedies", specialties: ["Wealth", "Health"], rating: 4.9, reviews: "41K", exp: 28, langs: "Hindi, Punjabi", status: "online" },
  { name: "Tara Kapoor", title: "Tarot · Numerology", specialties: ["Love", "Spiritual"], rating: 4.7, reviews: "19K", exp: 11, langs: "English, Hindi", status: "offline" },
  { name: "Acharya Devdutt", title: "Prashna · Muhurta", specialties: ["Career", "Marriage"], rating: 4.8, reviews: "27K", exp: 19, langs: "Hindi, Gujarati", status: "online" },
  { name: "Sri Lakshmi Rao", title: "Vastu · Palmistry", specialties: ["Wealth", "Spiritual"], rating: 4.8, reviews: "16K", exp: 14, langs: "Telugu, English", status: "busy" },
];

const SPEC_ICON = { Love: Heart, Career: Briefcase, Wealth: Coins, Marriage: Heart, Health: Sparkles, Spiritual: Sparkles };
const STATUS = {
  online: { label: "Online", cls: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30", dot: "bg-emerald-400 animate-pulse" },
  busy: { label: "In session", cls: "bg-amber-500/15 text-amber-300 border-amber-400/30", dot: "bg-amber-400" },
  offline: { label: "Away", cls: "bg-white/5 text-white/50 border-white/10", dot: "bg-white/40" },
};
const FILTERS = ["All", "Love", "Career", "Wealth"] as const;

export default function AstrologerCarousel() {
  const { openSignup } = useModals();
  const track = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [paused, setPaused] = useState(false);
  const list = ASTROLOGERS.filter((a) => filter === "All" || a.specialties.includes(filter));

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = (card?.offsetWidth ?? 320) + 24;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => scroll(1), 4200);
    return () => clearInterval(id);
  }, [paused, filter]);

  return (
    <section id="astrologers" className="relative py-28 sm:py-36">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_40%_at_50%_30%,rgba(255,107,0,0.08),transparent)]" />
      <div className="container-x">
        <SectionHeading
          eyebrow="The Inner Circle"
          title={
            <>
              Meet your <span className="text-gradient italic">cosmic guides</span>
            </>
          }
          sub="Hand-picked master astrologers — fewer than 1 in 40 applicants make it in — each tested on blind charts before joining the circle."
        />

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`relative rounded-full px-4 py-2 text-sm transition ${filter === f ? "text-white" : "text-white/55 hover:text-white"}`}
              >
                {filter === f && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-saffron-gradient" />}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={() => scroll(-1)} className="rounded-full border border-white/10 p-3 text-white/70 transition hover:border-saffron hover:text-white" aria-label="Previous">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button onClick={() => scroll(1)} className="rounded-full border border-white/10 p-3 text-white/70 transition hover:border-saffron hover:text-white" aria-label="Next">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={track}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-4 pb-6 sm:px-[max(1.5rem,calc((100vw-80rem)/2+2rem))]"
      >
        {list.map((a, i) => {
          const s = STATUS[a.status];
          return (
            <motion.article
              data-card
              key={a.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              whileHover={{ y: -8 }}
              className={`group relative w-[82vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-3xl border p-6 transition-colors sm:w-[320px] ${
                a.free ? "border-saffron/40 bg-gradient-to-b from-saffron/15 to-obsidian-800" : "border-white/10 bg-obsidian-800/80 hover:border-saffron/40"
              }`}
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-saffron/20 opacity-0 blur-3xl transition group-hover:opacity-100" />
              <div className="flex items-start justify-between">
                <div className="relative">
                  <div className="absolute -inset-1 rounded-full bg-gold-gradient opacity-60 blur-sm" />
                  <div className="relative rounded-full ring-2 ring-gold/60">
                    <CosmicAvatar seed={i + 3} name={a.name} size={84} />
                  </div>
                </div>
                <span className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${s.cls}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
                  {s.label}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-1.5">
                <h3 className="font-serif text-2xl font-semibold text-white">{a.name}</h3>
                <BadgeCheck className="h-4 w-4 shrink-0 text-saffron-soft" />
              </div>
              <p className="text-sm text-white/55">{a.title}</p>
              {a.free && <span className="mt-2 inline-block rounded-md bg-saffron/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-saffron-glow">Free 5-min chat</span>}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {a.specialties.map((sp) => {
                  const Icon = SPEC_ICON[sp];
                  return (
                    <span key={sp} className="flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-xs text-white/75">
                      <Icon className="h-3 w-3 text-saffron-soft" />
                      {sp}
                    </span>
                  );
                })}
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-white/5 pt-4 text-center">
                <div>
                  <div className="flex items-center justify-center gap-1 text-sm font-semibold text-white">
                    <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                    {a.rating}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-white/40">{a.reviews} reviews</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{a.exp} yrs</div>
                  <div className="text-[10px] uppercase tracking-wider text-white/40">Experience</div>
                </div>
                <div>
                  <Languages className="mx-auto h-4 w-4 text-white/70" />
                  <div className="truncate text-[10px] uppercase tracking-wider text-white/40">{a.langs}</div>
                </div>
              </div>

              {a.free ? (
                <a href="#chat" className="btn-primary mt-5 w-full">
                  <MessageCircle className="h-4 w-4" /> Chat free now
                </a>
              ) : (
                <button onClick={openSignup} className="btn-ghost mt-5 w-full">
                  Members only · Request invite
                </button>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
