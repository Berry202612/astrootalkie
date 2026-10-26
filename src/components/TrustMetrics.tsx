"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";
import { Users, ShieldCheck, Star, Globe2 } from "lucide-react";

const METRICS = [
  { icon: Users, value: 5, suffix: "Cr+", label: "Seekers guided" },
  { icon: Star, value: 4.9, suffix: "/5", label: "Average rating", decimals: 1 },
  { icon: Globe2, value: 140, suffix: "+", label: "Countries served" },
  { icon: ShieldCheck, value: 256, suffix: "-bit", label: "Encrypted sessions" },
];

function Counter({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{v.toFixed(decimals)}</span>;
}

export default function TrustMetrics() {
  return (
    <section className="relative z-10 -mt-10">
      <div className="container-x">
        <div className="glass grid grid-cols-2 divide-white/5 overflow-hidden rounded-3xl lg:grid-cols-4 lg:divide-x">
          {METRICS.map(({ icon: Icon, value, suffix, label, decimals }) => (
            <div key={label} className="flex flex-col items-center gap-2 px-4 py-8 text-center">
              <Icon className="h-5 w-5 text-saffron-soft" />
              <div className="font-serif text-4xl font-semibold text-white sm:text-5xl">
                <Counter to={value} decimals={decimals} />
                <span className="text-gradient">{suffix}</span>
              </div>
              <div className="text-xs uppercase tracking-[0.18em] text-white/50">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
