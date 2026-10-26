/**
 * Procedurally generated avatar — a deterministic cosmic portrait per seed.
 * Swap for real astrologer photos by passing `src`.
 */
export default function CosmicAvatar({ seed, name, src, size = 96 }: { seed: number; name: string; src?: string; size?: number }) {
  const hues = [24, 32, 14, 40, 8, 28];
  const h = hues[seed % hues.length];
  const id = `av-${seed}`;
  const initials = name
    .replace(/^(Acharya|Pt\.|Dr\.|Guru|Sri)\s+/i, "")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={name} width={size} height={size} className="rounded-full object-cover" />;
  }

  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className="rounded-full" role="img" aria-label={name}>
      <defs>
        <radialGradient id={`${id}-bg`} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor={`hsl(${h + 15} 100% 72%)`} />
          <stop offset="45%" stopColor={`hsl(${h} 100% 48%)`} />
          <stop offset="100%" stopColor={`hsl(${h - 10} 80% 10%)`} />
        </radialGradient>
        <linearGradient id={`${id}-fig`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a0d05" stopOpacity=".55" />
          <stop offset="100%" stopColor="#0a0a0c" stopOpacity=".95" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" fill={`url(#${id}-bg)`} />
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={i}
          x1="50"
          y1="50"
          x2={(50 + 60 * Math.cos((i * Math.PI) / 6 + seed)).toFixed(2)}
          y2={(50 + 60 * Math.sin((i * Math.PI) / 6 + seed)).toFixed(2)}
          stroke="#FCD98A"
          strokeOpacity=".12"
        />
      ))}
      <circle cx="50" cy="50" r="34" fill="none" stroke="#FCD98A" strokeOpacity=".25" strokeDasharray="1.5 3" />
      {/* Bust silhouette */}
      <circle cx="50" cy="42" r="15" fill={`url(#${id}-fig)`} />
      <path d="M18 100c2-22 16-34 32-34s30 12 32 34z" fill={`url(#${id}-fig)`} />
      <circle cx="50" cy="31" r="1.8" fill="#FF6B00" />
      <text x="50" y="47" textAnchor="middle" fontFamily="Georgia, serif" fontSize="13" fill="#FCD98A" opacity=".9">
        {initials}
      </text>
    </svg>
  );
}
