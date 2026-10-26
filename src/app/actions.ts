"use server";

import { headers } from "next/headers";
import { computeChart } from "@/lib/astro";

export type SignupState = {
  ok: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  demo?: boolean;
  firstName?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function dbConfigured() {
  const url = process.env.DATABASE_URL;
  return Boolean(url && !url.includes("USER:PASSWORD"));
}

export async function submitSignup(form: FormData): Promise<SignupState> {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const data = {
    name: get("name"),
    email: get("email").toLowerCase(),
    phone: get("phone") || null,
    gender: get("gender") || null,
    dob: get("dob"),
    tob: get("tob") || null,
    timeUnknown: get("timeUnknown") === "on",
    place: get("place"),
    focusAreas: form.getAll("focus").map(String).slice(0, 6),
    intention: get("intention").slice(0, 500) || null,
    referral: get("referral") || null,
  };

  const fieldErrors: Record<string, string> = {};
  if (data.name.length < 2) fieldErrors.name = "Please enter your full name";
  if (!EMAIL_RE.test(data.email)) fieldErrors.email = "Enter a valid email";
  if (data.phone && !/^[+\d][\d\s-]{7,15}$/.test(data.phone)) fieldErrors.phone = "Enter a valid phone number";
  const dobDate = new Date(`${data.dob}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.dob) || isNaN(+dobDate) || dobDate > new Date() || dobDate.getUTCFullYear() < 1900)
    fieldErrors.dob = "Enter a valid date of birth";
  if (!data.timeUnknown && data.tob && !/^\d{2}:\d{2}$/.test(data.tob)) fieldErrors.tob = "Enter a valid time";
  if (data.place.length < 2) fieldErrors.place = "Enter your place of birth";
  if (Object.keys(fieldErrors).length) return { ok: false, error: "Please check the highlighted fields.", fieldErrors };

  const tob = data.timeUnknown ? null : data.tob;
  const chart = computeChart({ dob: data.dob, tob });
  const firstName = data.name.split(" ")[0];

  if (!dbConfigured()) {
    console.warn("[signup] DATABASE_URL not set — running in demo mode, not persisted:", data.email);
    return { ok: true, demo: true, firstName };
  }

  try {
    const { prisma } = await import("@/lib/prisma");
    const ua = (await headers()).get("user-agent")?.slice(0, 300) ?? null;
    const record = {
      name: data.name,
      phone: data.phone,
      gender: data.gender,
      birthDate: dobDate,
      birthTime: tob,
      timeUnknown: data.timeUnknown,
      birthPlace: data.place,
      focusAreas: data.focusAreas,
      intention: data.intention,
      referral: data.referral,
      sunSign: chart.sunSign,
      moonSign: chart.moonSign,
      nakshatra: chart.nakshatra,
      userAgent: ua,
    };
    await prisma.seeker.upsert({
      where: { email: data.email },
      create: { email: data.email, ...record },
      update: record,
    });
    return { ok: true, firstName };
  } catch (err) {
    console.error("[signup] database error", err);
    return { ok: false, error: "We couldn't save your details right now. Please try again in a moment." };
  }
}
