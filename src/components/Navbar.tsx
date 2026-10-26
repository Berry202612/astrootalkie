"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Lock } from "lucide-react";
import Logo from "./Logo";
import { useModals } from "./ModalProvider";

const links = [
  { href: "#astrologers", label: "Astrologers" },
  { href: "#how", label: "How it works" },
  { href: "#chat", label: "Free Chat" },
  { href: "#stories", label: "Stories" },
  { href: "#app", label: "Get the App" },
];

export default function Navbar() {
  const { openSignup } = useModals();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-white/5 bg-obsidian/75 py-3 backdrop-blur-xl" : "py-5"
      }`}
    >
      <nav className="container-x flex items-center justify-between">
        <Logo />
        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-white/70 transition hover:text-saffron-glow">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-3 lg:flex">
          <a href="#chat" className="text-sm font-medium text-white/80 hover:text-white">
            Try free
          </a>
          <button onClick={openSignup} className="btn-primary !px-5 !py-2.5">
            <Lock className="h-3.5 w-3.5" /> Request Invite
          </button>
        </div>
        <button className="rounded-full p-2 text-white lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/5 bg-obsidian/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-x flex flex-col gap-1 py-4">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-white/80 hover:bg-white/5">
                  {l.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setOpen(false);
                  openSignup();
                }}
                className="btn-primary mt-2"
              >
                <Lock className="h-4 w-4" /> Request Invite
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
