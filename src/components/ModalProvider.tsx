"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import SignupModal from "./SignupModal";

export type BirthProfile = { name: string; dob: string; tob: string; place: string };

type Ctx = {
  openSignup: () => void;
  closeSignup: () => void;
  profile: BirthProfile | null;
  setProfile: (p: BirthProfile) => void;
};

const ModalCtx = createContext<Ctx | null>(null);
const KEY = "astrootalkie:profile";

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [profile, setProfileState] = useState<BirthProfile | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(KEY);
      if (raw) setProfileState(JSON.parse(raw));
    } catch {}
  }, []);

  const setProfile = useCallback((p: BirthProfile) => {
    setProfileState(p);
    try {
      sessionStorage.setItem(KEY, JSON.stringify(p));
    } catch {}
  }, []);

  return (
    <ModalCtx.Provider
      value={{ openSignup: () => setOpen(true), closeSignup: () => setOpen(false), profile, setProfile }}
    >
      {children}
      <SignupModal open={open} onClose={() => setOpen(false)} />
    </ModalCtx.Provider>
  );
}

export function useModals() {
  const ctx = useContext(ModalCtx);
  if (!ctx) throw new Error("useModals must be used inside <ModalProvider>");
  return ctx;
}
