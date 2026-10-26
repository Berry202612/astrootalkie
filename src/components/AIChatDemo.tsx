"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send, Timer, Sparkles, Lock, ShieldCheck, RotateCcw, CalendarDays, Clock, MapPin } from "lucide-react";
import CosmicAvatar from "./CosmicAvatar";
import { useModals, type BirthProfile } from "./ModalProvider";
import { computeChart } from "@/lib/astro";
import { site } from "@/lib/site";

type Msg = { id: string; role: "user" | "assistant"; content: string; hidden?: boolean };

const SESSION_MS = site.chatMinutes * 60_000;
const SUGGESTIONS = ["When will I find true love?", "Is a career change right for me?", "How can I attract more wealth?", "What does my nakshatra say about me?"];
const uid = () => Math.random().toString(36).slice(2, 10);

export default function AIChatDemo() {
  const { profile, setProfile, openSignup } = useModals();
  const [intake, setIntake] = useState<BirthProfile>({ name: "", dob: "", tob: "", place: "" });
  const [active, setActive] = useState<BirthProfile | null>(null);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [endAt, setEndAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [err, setErr] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const abort = useRef<AbortController | null>(null);

  useEffect(() => {
    if (profile) setIntake((p) => (p.dob ? p : { ...profile }));
  }, [profile]);

  useEffect(() => {
    if (!endAt) return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [endAt]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, waiting]);

  useEffect(() => () => abort.current?.abort(), []);

  const remaining = endAt ? Math.max(0, endAt - now) : SESSION_MS;
  const expired = Boolean(endAt) && remaining <= 0;
  const mm = String(Math.floor(remaining / 60_000)).padStart(1, "0");
  const ss = String(Math.floor((remaining % 60_000) / 1000)).padStart(2, "0");
  const chart = useMemo(() => (active ? computeChart({ dob: active.dob, tob: active.tob || null }) : null), [active]);

  async function ask(history: Msg[], p: BirthProfile) {
    setErr("");
    setWaiting(true);
    setStreaming(true);
    const id = uid();
    abort.current = new AbortController();
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile: p, messages: history.map(({ role, content }) => ({ role, content })) }),
        signal: abort.current.signal,
      });
      if (!res.ok || !res.body) throw new Error(res.status === 429 ? "Your free session has reached its limit." : "The stars are clouded — please try again.");
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let first = true;
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        const text = dec.decode(value, { stream: true });
        if (first) {
          first = false;
          setWaiting(false);
          setMessages((m) => [...m, { id, role: "assistant", content: text }]);
        } else {
          setMessages((m) => m.map((x) => (x.id === id ? { ...x, content: x.content + text } : x)));
        }
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") setErr((e as Error).message);
    } finally {
      setWaiting(false);
      setStreaming(false);
    }
  }

  function begin(e: React.FormEvent) {
    e.preventDefault();
    if (!intake.dob || !intake.place.trim()) {
      setErr("Please add at least your date and place of birth.");
      return;
    }
    const p = { ...intake, name: intake.name.trim() || "Seeker" };
    setProfile(p);
    setActive(p);
    setEndAt(Date.now() + SESSION_MS);
    setNow(Date.now());
    const opener: Msg = { id: uid(), role: "user", content: "Namaste, please read my chart and introduce what you see.", hidden: true };
    setMessages([opener]);
    ask([opener], p);
  }

  function send(text: string) {
    const t = text.trim();
    if (!t || streaming || expired || !active) return;
    const m: Msg = { id: uid(), role: "user", content: t };
    const next = [...messages, m];
    setMessages(next);
    setInput("");
    ask(next, active);
  }

  function reset() {
    abort.current?.abort();
    setActive(null);
    setMessages([]);
    setEndAt(null);
    setErr("");
  }

  return (
    <div className="relative mx-auto w-full max-w-2xl">
      <div className="absolute -inset-px rounded-[28px] bg-gradient-to-b from-saffron/50 via-gold/10 to-transparent" />
      <div className="relative flex h-[620px] flex-col overflow-hidden rounded-[28px] bg-obsidian-800">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-white/5 bg-obsidian-700/60 px-5 py-4 backdrop-blur">
          <div className="relative">
            <div className="rounded-full ring-2 ring-saffron/60">
              <CosmicAvatar seed={3} name="Acharya Vedanshi" size={44} />
            </div>
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-obsidian-800 bg-emerald-400" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-serif text-lg font-semibold leading-tight text-white">Acharya Vedanshi</div>
            <div className="truncate text-xs text-emerald-300/80">
              {waiting ? "typing…" : streaming ? "writing…" : "Online · Vedic Astrologer"}
            </div>
          </div>
          <div
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-sm tabular-nums ${
              expired ? "border-red-400/40 text-red-300" : remaining < 60_000 && endAt ? "border-amber-400/40 text-amber-300" : "border-white/10 text-white/80"
            }`}
            aria-label="Time remaining"
          >
            <Timer className="h-3.5 w-3.5" />
            {mm}:{ss}
          </div>
          {active && (
            <button onClick={reset} className="rounded-full p-2 text-white/40 hover:bg-white/5 hover:text-white" aria-label="Restart">
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
        </div>
        {endAt && <div className="h-0.5 bg-saffron-gradient transition-[width] duration-300" style={{ width: `${(remaining / SESSION_MS) * 100}%` }} />}

        {/* Body */}
        {!active ? (
          <form onSubmit={begin} className="flex flex-1 flex-col justify-center gap-4 overflow-y-auto px-6 py-6 sm:px-10">
            <div className="text-center">
              <Sparkles className="mx-auto h-8 w-8 text-saffron-soft" />
              <h3 className="mt-3 font-serif text-3xl font-semibold text-white">Your free {site.chatMinutes}-minute reading</h3>
              <p className="mt-1 text-sm text-white/55">No signup needed. Share your birth details and begin.</p>
            </div>
            <input className="field" placeholder="Your first name" value={intake.name} onChange={(e) => setIntake({ ...intake, name: e.target.value })} />
            <div className="grid grid-cols-2 gap-3">
              <label className="relative">
                <CalendarDays className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
                <input className="field pl-10" type="date" required max={new Date().toISOString().slice(0, 10)} value={intake.dob} onChange={(e) => setIntake({ ...intake, dob: e.target.value })} aria-label="Date of birth" />
              </label>
              <label className="relative">
                <Clock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
                <input className="field pl-10" type="time" value={intake.tob} onChange={(e) => setIntake({ ...intake, tob: e.target.value })} aria-label="Time of birth" />
              </label>
            </div>
            <label className="relative">
              <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
              <input className="field pl-10" placeholder="Place of birth (e.g. Varanasi)" required value={intake.place} onChange={(e) => setIntake({ ...intake, place: e.target.value })} />
            </label>
            {err && <p className="text-center text-xs text-red-300">{err}</p>}
            <button className="btn-primary mt-2 !py-4">
              <Sparkles className="h-4 w-4" /> Begin consultation
            </button>
            <p className="flex items-center justify-center gap-1.5 text-[11px] text-white/35">
              <ShieldCheck className="h-3.5 w-3.5" /> Free sessions are automated, private and not stored. For reflection only.
            </p>
          </form>
        ) : (
          <>
            <div ref={scroller} className="flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6">
              {chart && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto flex max-w-md flex-wrap justify-center gap-2 text-[11px]">
                  {[
                    `☾ ${chart.moonSign.split(" ")[0]} Moon`,
                    `✦ ${chart.nakshatra} · pada ${chart.pada}`,
                    `☉ ${chart.sunSign.split(" ")[0]} Sun`,
                  ].map((t) => (
                    <span key={t} className="rounded-full border border-gold/20 bg-gold/5 px-3 py-1 text-gold-soft">
                      {t}
                    </span>
                  ))}
                </motion.div>
              )}
              <AnimatePresence initial={false}>
                {messages
                  .filter((m) => !m.hidden)
                  .map((m) => (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          m.role === "user" ? "rounded-br-md bg-saffron-gradient text-white" : "rounded-bl-md border border-white/5 bg-white/[0.05] text-white/90"
                        }`}
                      >
                        {m.content}
                      </div>
                    </motion.div>
                  ))}
              </AnimatePresence>
              {waiting && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-white/5 bg-white/[0.05] px-4 py-4">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-2 w-2 rounded-full bg-saffron-soft"
                        animate={{ y: [0, -5, 0], opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
              {err && <p className="text-center text-xs text-red-300">{err}</p>}
              {expired && !streaming && (
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-saffron/30 bg-saffron/10 p-5 text-center">
                  <Lock className="mx-auto h-5 w-5 text-saffron-glow" />
                  <p className="mt-2 font-serif text-xl text-white">Your free session has ended</p>
                  <p className="mt-1 text-xs text-white/60">Unlock full kundli readings and master astrologers with an invitation.</p>
                  <button onClick={openSignup} className="btn-primary mt-4">
                    Request your invite
                  </button>
                </motion.div>
              )}
            </div>

            {!expired && messages.filter((m) => m.role === "user" && !m.hidden).length === 0 && !streaming && (
              <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-2 sm:px-6">
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => send(s)} className="shrink-0 rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/70 transition hover:border-saffron/60 hover:text-white">
                    {s}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-white/5 bg-obsidian-700/40 p-3"
            >
              <input
                className="field flex-1 !rounded-full"
                placeholder={expired ? "Session ended" : "Ask about love, career, wealth…"}
                value={input}
                disabled={expired}
                maxLength={500}
                onChange={(e) => setInput(e.target.value)}
              />
              <button disabled={!input.trim() || streaming || expired} className="btn-primary !rounded-full !p-3" aria-label="Send">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
