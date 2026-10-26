/**
 * Lightweight, dependency-free sidereal (Vedic) chart approximations.
 * Accuracy: Sun ≈ ±0.1°, Moon ≈ ±1–2° — plenty for a teaser reading, not for a full kundli.
 * Birth time is interpreted as IST (UTC+5:30) since the platform targets Indian seekers.
 */

export type BirthInput = { name?: string; dob: string; tob?: string | null; place?: string };

export const RASHIS = [
  { name: "Mesha", western: "Aries", lord: "Mars", element: "Fire" },
  { name: "Vrishabha", western: "Taurus", lord: "Venus", element: "Earth" },
  { name: "Mithuna", western: "Gemini", lord: "Mercury", element: "Air" },
  { name: "Karka", western: "Cancer", lord: "Moon", element: "Water" },
  { name: "Simha", western: "Leo", lord: "Sun", element: "Fire" },
  { name: "Kanya", western: "Virgo", lord: "Mercury", element: "Earth" },
  { name: "Tula", western: "Libra", lord: "Venus", element: "Air" },
  { name: "Vrishchika", western: "Scorpio", lord: "Mars", element: "Water" },
  { name: "Dhanu", western: "Sagittarius", lord: "Jupiter", element: "Fire" },
  { name: "Makara", western: "Capricorn", lord: "Saturn", element: "Earth" },
  { name: "Kumbha", western: "Aquarius", lord: "Saturn", element: "Air" },
  { name: "Meena", western: "Pisces", lord: "Jupiter", element: "Water" },
] as const;

export const NAKSHATRAS = [
  ["Ashwini", "Ketu"], ["Bharani", "Venus"], ["Krittika", "Sun"], ["Rohini", "Moon"],
  ["Mrigashira", "Mars"], ["Ardra", "Rahu"], ["Punarvasu", "Jupiter"], ["Pushya", "Saturn"],
  ["Ashlesha", "Mercury"], ["Magha", "Ketu"], ["Purva Phalguni", "Venus"], ["Uttara Phalguni", "Sun"],
  ["Hasta", "Moon"], ["Chitra", "Mars"], ["Swati", "Rahu"], ["Vishakha", "Jupiter"],
  ["Anuradha", "Saturn"], ["Jyeshtha", "Mercury"], ["Mula", "Ketu"], ["Purva Ashadha", "Venus"],
  ["Uttara Ashadha", "Sun"], ["Shravana", "Moon"], ["Dhanishta", "Mars"], ["Shatabhisha", "Rahu"],
  ["Purva Bhadrapada", "Jupiter"], ["Uttara Bhadrapada", "Saturn"], ["Revati", "Mercury"],
] as const;

const rad = (d: number) => (d * Math.PI) / 180;
const norm = (d: number) => ((d % 360) + 360) % 360;

function daysSinceJ2000(dob: string, tob?: string | null) {
  const [y, m, d] = dob.split("-").map(Number);
  const [hh, mm] = (tob && /^\d{1,2}:\d{2}/.test(tob) ? tob : "12:00").split(":").map(Number);
  const utcMs = Date.UTC(y, m - 1, d, hh, mm) - 330 * 60_000; // IST → UTC
  return (utcMs - Date.UTC(2000, 0, 1, 12)) / 86_400_000;
}

// Lahiri ayanamsa ≈ 23.853° at J2000, precessing ~50.29"/yr
const ayanamsa = (days: number) => 23.853 + (days / 365.25) * (50.29 / 3600);

function sunLongitude(n: number) {
  const L = norm(280.46 + 0.9856474 * n);
  const g = rad(norm(357.528 + 0.9856003 * n));
  return norm(L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g));
}

function moonLongitude(n: number) {
  const L = norm(218.316 + 13.176396 * n);
  const M = rad(norm(134.963 + 13.064993 * n));
  const Ms = rad(norm(357.529 + 0.98560028 * n));
  const D = rad(norm(297.85 + 12.190749 * n));
  const F = rad(norm(93.272 + 13.22935 * n));
  return norm(
    L +
      6.289 * Math.sin(M) +
      1.274 * Math.sin(2 * D - M) +
      0.658 * Math.sin(2 * D) +
      0.214 * Math.sin(2 * M) -
      0.186 * Math.sin(Ms) -
      0.114 * Math.sin(2 * F),
  );
}

function reduceDigits(s: string): number {
  let n = s.split("").reduce((a, c) => a + Number(c), 0);
  while (n > 9 && n !== 11 && n !== 22) n = String(n).split("").reduce((a, c) => a + Number(c), 0);
  return n;
}

export function computeChart(input: BirthInput) {
  const n = daysSinceJ2000(input.dob, input.tob);
  const ay = ayanamsa(n);
  const sunSid = norm(sunLongitude(n) - ay);
  const moonSid = norm(moonLongitude(n) - ay);
  const sun = RASHIS[Math.floor(sunSid / 30)];
  const moon = RASHIS[Math.floor(moonSid / 30)];
  const span = 360 / 27;
  const [nakshatra, nakshatraLord] = NAKSHATRAS[Math.floor(moonSid / span)];
  return {
    sunSign: `${sun.name} (${sun.western})`,
    sunLord: sun.lord as string,
    moonSign: `${moon.name} (${moon.western})`,
    moonLord: moon.lord as string,
    element: moon.element as string,
    nakshatra: nakshatra as string,
    nakshatraLord: nakshatraLord as string,
    pada: Math.floor((moonSid % span) / (span / 4)) + 1,
    lifePath: reduceDigits(input.dob.replace(/\D/g, "")),
    timeKnown: Boolean(input.tob),
  };
}

export type ChartSnapshot = ReturnType<typeof computeChart>;
