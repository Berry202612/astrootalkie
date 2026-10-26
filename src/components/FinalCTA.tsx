"use client";

import { Lock, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";
import { useModals } from "./ModalProvider";

export default function FinalCTA() {
  const { openSignup } = useModals();
  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute left-1/2 top-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.35),transparent_65%)] blur-2xl" />
      <div className="absolute left-1/2 top-1/2 -z-10 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 animate-spin-slower rounded-full border border-dashed border-gold/20" />
      <Reveal className="container-x text-center">
        <span className="eyebrow">
          <Lock className="h-3 w-3" /> Next cohort closes soon
        </span>
        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-5xl font-semibold leading-[1.05] text-white sm:text-7xl">
          The stars have been <span className="text-gradient italic">waiting for you.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-white/60">
          Seats are released in small cohorts to keep every reading personal. Request yours today.
        </p>
        <button onClick={openSignup} className="btn-primary mt-10 !px-10 !py-4 text-base">
          <Sparkles className="h-4 w-4" /> Request Your Invite
        </button>
      </Reveal>
    </section>
  );
}
