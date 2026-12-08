import Logo from "./Logo";
import { ShieldCheck, Building2, Mail, Phone } from "lucide-react";

const COLS = [
  { h: "Guidance", l: ["Kundli reading", "Love & marriage", "Career", "Wealth", "Muhurta"] },
  { h: "Company", l: ["About", "Become an astrologer", "Careers", "Press"] },
  { h: "Trust", l: ["Privacy", "Terms", "Refunds", "Contact"] },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-obsidian-900 pb-10 pt-16">
      <div className="container-x grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-white/45">
            An invite-only sanctuary for Vedic astrology and spiritual guidance, guided by a hand-picked circle of master astrologers.
          </p>
          <p className="mt-4 flex items-center gap-2 text-xs text-white/40">
            <ShieldCheck className="h-4 w-4 text-saffron-soft" /> 256-bit encrypted · Data never sold
          </p>
          <div className="mt-6 space-y-2 text-sm text-white/50">
            <p className="flex items-center gap-2 font-semibold text-white/70">
              <Building2 className="h-4 w-4 text-saffron-soft" /> VERISANSE TECH PVT LTD
            </p>
            <a href="mailto:techverisanse@gmail.com" className="flex items-center gap-2 transition hover:text-saffron-glow">
              <Mail className="h-4 w-4 text-saffron-soft" /> techverisanse@gmail.com
            </a>
            <a href="tel:+918750346844" className="flex items-center gap-2 transition hover:text-saffron-glow">
              <Phone className="h-4 w-4 text-saffron-soft" /> +91 87503 46844
            </a>
          </div>
        </div>
        {COLS.map((c) => (
          <div key={c.h}>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{c.h}</div>
            <ul className="mt-4 space-y-2.5">
              {c.l.map((x) => (
                <li key={x}>
                  <a href="#" className="text-sm text-white/45 transition hover:text-saffron-glow">
                    {x}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-x mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-white/35 sm:flex-row">
        <span>© {new Date().getFullYear()} astrootalkie · VERISANSE TECH PVT LTD. All rights reserved.</span>
        <span>Astrology is for guidance and reflection, not a substitute for professional advice.</span>
      </div>
    </footer>
  );
}
