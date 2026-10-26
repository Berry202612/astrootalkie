"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowRight, ArrowLeft, Loader2, Lock, User, CalendarDays, Sparkles, CheckCircle2, MessageCircle, MapPin, Clock } from "lucide-react";
import { submitSignup } from "@/app/actions";
import { computeChart } from "@/lib/astro";
import { useModals } from "./ModalProvider";

const CITIES = [
  "Mumbai, Maharashtra", "Delhi", "Bengaluru, Karnataka", "Hyderabad, Telangana", "Ahmedabad, Gujarat",
  "Chennai, Tamil Nadu", "Kolkata, West Bengal", "Pune, Maharashtra", "Jaipur, Rajasthan", "Lucknow, Uttar Pradesh",
  "Varanasi, Uttar Pradesh", "Chandigarh", "Indore, Madhya Pradesh", "Bhopal, Madhya Pradesh", "Patna, Bihar",
  "Kochi, Kerala", "Guwahati, Assam", "Ujjain, Madhya Pradesh", "Haridwar, Uttarakhand", "Amritsar, Punjab",
];
const FOCUS = ["Love & relationships", "Marriage timing", "Career & job", "Business & wealth", "Health & wellbeing", "Education", "Spiritual growth", "Family & children"];
const STEPS = [
  { icon: User, label: "About you" },
  { icon: CalendarDays, label: "Birth details" },
  { icon: Sparkles, label: "Intentions" },
];

type Form = {
  name: string; email: string; phone: string; gender: string;
  dob: string; tob: string; timeUnknown: boolean; place: string;
  focus: string[]; intention: string; referral: string;
};
const EMPTY: Form = { name: "", email: "", phone: "", gender: "", dob: "", tob: "", timeUnknown: false, place: "", focus: [], intention: "", referral: "" };

export default function SignupModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { setProfile } = useModals();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [done, setDone] = useState<{ demo?: boolean; firstName?: string } | null>(null);
  const [pending, start] = useTransition();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  // Reset after closing a completed signup
  useEffect(() => {
    if (!open && done) {
      const t = setTimeout(() => {
        setDone(null);
        setStep(0);
        setF(EMPTY);
      }, 400);
      return () => clearTimeout(t);
    }
  }, [open, done]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setF((p) => ({ ...p, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const validate = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (f.name.trim().length < 2) e.name = "Please enter your full name";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Enter a valid email";
      if (f.phone && !/^[+\d][\d\s-]{7,15}$/.test(f.phone)) e.phone = "Enter a valid phone number";
    }
    if (s === 1) {
      if (!f.dob) e.dob = "Date of birth is required";
      else if (new Date(f.dob) > new Date()) e.dob = "Date can't be in the future";
      if (!f.timeUnknown && !f.tob) e.tob = "Add a time, or tick “I don't know”";
      if (f.place.trim().length < 2) e.place = "Place of birth is required";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validate(step)) return;
    setDir(1);
    setStep((s) => s + 1);
  };
  const back = () => {
    setDir(-1);
    setStep((s) => s - 1);
  };

  const submit = () => {
    // Re-check earlier steps and jump back to the first one with an error
    for (const s of [0, 1]) {
      if (!validate(s)) {
        setDir(-1);
        setStep(s);
        return;
      }
    }
    setServerError(null);
    const fd = new FormData();
    Object.entries(f).forEach(([k, v]) => {
      if (k === "focus") (v as string[]).forEach((x) => fd.append("focus", x));
      else if (k === "timeUnknown") v && fd.set("timeUnknown", "on");
      else fd.set(k, String(v));
    });
    start(async () => {
      const res = await submitSignup(fd);
      if (res.ok) {
        setDone({ demo: res.demo, firstName: res.firstName });
        setProfile({ name: f.name, dob: f.dob, tob: f.timeUnknown ? "" : f.tob, place: f.place });
      } else {
        setServerError(res.error ?? "Something went wrong");
        if (res.fieldErrors) {
          setErrors(res.fieldErrors);
          if (res.fieldErrors.name || res.fieldErrors.email || res.fieldErrors.phone) setStep(0);
          else if (res.fieldErrors.dob || res.fieldErrors.tob || res.fieldErrors.place) setStep(1);
        }
      }
    });
  };

  const chart = useMemo(() => (done && f.dob ? computeChart({ dob: f.dob, tob: f.timeUnknown ? null : f.tob }) : null), [done, f.dob, f.tob, f.timeUnknown]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Request an invite"
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="relative max-h-[94svh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-white/10 bg-obsidian-800 shadow-glow-lg sm:rounded-3xl"
          >
            <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-saffron/25 blur-3xl" />
            <button onClick={onClose} className="absolute right-4 top-4 z-10 rounded-full p-2 text-white/50 hover:bg-white/5 hover:text-white" aria-label="Close">
              <X className="h-5 w-5" />
            </button>

            {done ? (
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="relative px-6 pb-8 pt-12 text-center sm:px-10">
                <motion.div
                  initial={{ scale: 0, rotate: -40 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-saffron-gradient shadow-glow-lg"
                >
                  <CheckCircle2 className="h-10 w-10 text-white" />
                </motion.div>
                <h2 className="mt-6 font-serif text-3xl font-semibold text-white">Thank you{done.firstName ? `, ${done.firstName}` : ""}!</h2>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-white/65">
                  Your birth chart is queued. This is an invite-only platform — we will review your details and connect with you soon.
                </p>

                {chart && (
                  <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl border border-gold/20 bg-gold/5 p-4 text-left">
                    {[
                      ["Moon sign", chart.moonSign.split(" ")[0]],
                      ["Nakshatra", chart.nakshatra],
                      ["Sun sign", chart.sunSign.split(" ")[0]],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <div className="text-[10px] uppercase tracking-widest text-gold/70">{k}</div>
                        <div className="mt-1 font-serif text-lg text-white">{v}</div>
                      </div>
                    ))}
                  </div>
                )}

                {done.demo && (
                  <p className="mt-4 rounded-lg border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-[11px] text-amber-200/80">
                    Demo mode: set <code>DATABASE_URL</code> to persist signups to Neon.
                  </p>
                )}

                <div className="mt-7 flex flex-col gap-3">
                  <a
                    href="#chat"
                    onClick={onClose}
                    className="btn-primary w-full"
                  >
                    <MessageCircle className="h-4 w-4" /> While you wait — try your free 5-min reading
                  </a>
                  <button onClick={onClose} className="text-sm text-white/50 hover:text-white">
                    Close
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="relative px-6 pb-7 pt-8 sm:px-10">
                <span className="eyebrow">
                  <Lock className="h-3 w-3" /> Request an invite
                </span>
                <h2 className="mt-4 font-serif text-3xl font-semibold text-white">Initialise your natal chart</h2>
                <p className="mt-1 text-sm text-white/55">Takes 60 seconds. Reviewed personally by our council.</p>

                {/* Stepper */}
                <div className="mt-6 flex items-center gap-2">
                  {STEPS.map((s, i) => (
                    <div key={s.label} className="flex flex-1 items-center gap-2">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs transition ${
                          i < step ? "border-saffron bg-saffron text-white" : i === step ? "border-saffron text-saffron-glow" : "border-white/15 text-white/40"
                        }`}
                      >
                        <s.icon className="h-4 w-4" />
                      </div>
                      <span className={`hidden text-xs sm:block ${i === step ? "text-white" : "text-white/40"}`}>{s.label}</span>
                      {i < STEPS.length - 1 && <div className={`h-px flex-1 ${i < step ? "bg-saffron" : "bg-white/10"}`} />}
                    </div>
                  ))}
                </div>

                <form
                  className="mt-7 min-h-[300px]"
                  onSubmit={(e) => {
                    e.preventDefault();
                    step < 2 ? next() : submit();
                  }}
                >
                  <AnimatePresence mode="wait" custom={dir}>
                    <motion.div
                      key={step}
                      custom={dir}
                      initial={{ opacity: 0, x: dir * 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: dir * -40 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      {step === 0 && (
                        <>
                          <Field label="Full name" error={errors.name}>
                            <input className="field" autoFocus value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="Ananya Sharma" autoComplete="name" />
                          </Field>
                          <Field label="Email" error={errors.email}>
                            <input className="field" type="email" value={f.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" autoComplete="email" />
                          </Field>
                          <div className="grid grid-cols-2 gap-3">
                            <Field label="Phone (optional)" error={errors.phone}>
                              <input className="field" type="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+91 98765 43210" autoComplete="tel" />
                            </Field>
                            <Field label="Gender">
                              <select className="field" value={f.gender} onChange={(e) => set("gender", e.target.value)}>
                                <option value="">Prefer not to say</option>
                                <option>Female</option>
                                <option>Male</option>
                                <option>Non-binary</option>
                              </select>
                            </Field>
                          </div>
                        </>
                      )}

                      {step === 1 && (
                        <>
                          <Field label="Date of birth" error={errors.dob} icon={CalendarDays}>
                            <input className="field" type="date" autoFocus max={new Date().toISOString().slice(0, 10)} value={f.dob} onChange={(e) => set("dob", e.target.value)} />
                          </Field>
                          <Field label="Time of birth (IST)" error={errors.tob} icon={Clock}>
                            <input className="field disabled:opacity-40" type="time" disabled={f.timeUnknown} value={f.tob} onChange={(e) => set("tob", e.target.value)} />
                            <label className="mt-2 flex cursor-pointer items-center gap-2 text-xs text-white/55">
                              <input type="checkbox" className="accent-saffron" checked={f.timeUnknown} onChange={(e) => set("timeUnknown", e.target.checked)} />
                              I don&apos;t know my exact birth time
                            </label>
                          </Field>
                          <Field label="Place of birth" error={errors.place} icon={MapPin}>
                            <input className="field" list="cities" value={f.place} onChange={(e) => set("place", e.target.value)} placeholder="City, State" autoComplete="off" />
                            <datalist id="cities">
                              {CITIES.map((c) => (
                                <option key={c} value={c} />
                              ))}
                            </datalist>
                          </Field>
                        </>
                      )}

                      {step === 2 && (
                        <>
                          <div>
                            <span className="label">What would you like guidance on?</span>
                            <div className="flex flex-wrap gap-2">
                              {FOCUS.map((x) => {
                                const on = f.focus.includes(x);
                                return (
                                  <button
                                    type="button"
                                    key={x}
                                    onClick={() => set("focus", on ? f.focus.filter((y) => y !== x) : [...f.focus, x])}
                                    className={`rounded-full border px-3 py-1.5 text-xs transition ${on ? "border-saffron bg-saffron/20 text-white" : "border-white/10 text-white/60 hover:border-white/30"}`}
                                  >
                                    {x}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                          <Field label="Anything on your mind? (optional)">
                            <textarea className="field min-h-[88px] resize-none" maxLength={500} value={f.intention} onChange={(e) => set("intention", e.target.value)} placeholder="A question or situation you'd like clarity on…" />
                          </Field>
                          <Field label="Invite / referral code (optional)">
                            <input className="field uppercase" value={f.referral} onChange={(e) => set("referral", e.target.value)} placeholder="e.g. COSMIC-7X2" />
                          </Field>
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {serverError && <p className="mt-4 rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-300">{serverError}</p>}

                  <div className="mt-7 flex items-center gap-3">
                    {step > 0 && (
                      <button type="button" onClick={back} className="btn-ghost !px-4">
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                    )}
                    <button type="submit" disabled={pending} className="btn-primary flex-1">
                      {pending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" /> Aligning the stars…
                        </>
                      ) : step < 2 ? (
                        <>
                          Continue <ArrowRight className="h-4 w-4" />
                        </>
                      ) : (
                        <>
                          <Lock className="h-4 w-4" /> Submit for review
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-4 text-center text-[11px] text-white/35">
                    Encrypted &amp; private. We never share your birth data.
                  </p>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, error, icon: Icon, children }: { label: string; error?: string; icon?: React.ElementType; children: React.ReactNode }) {
  return (
    <div>
      <span className="label flex items-center gap-1.5">
        {Icon && <Icon className="h-3 w-3" />}
        {label}
      </span>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-300">{error}</p>}
    </div>
  );
}
