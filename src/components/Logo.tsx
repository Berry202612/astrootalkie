import { site } from "@/lib/site";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`flex items-center gap-2.5 ${className}`} aria-label={`${site.name} home`}>
      <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden>
        <defs>
          <radialGradient id="lg-core" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#FFD49A" />
            <stop offset="55%" stopColor="#FF6B00" />
            <stop offset="100%" stopColor="#B83E00" />
          </radialGradient>
        </defs>
        <circle cx="20" cy="20" r="18.5" fill="none" stroke="#F5B942" strokeOpacity=".5" strokeDasharray="2 3" />
        <circle cx="20" cy="20" r="11" fill="url(#lg-core)" />
        <path d="M20 4v6M20 30v6M4 20h6M30 20h6" stroke="#F5B942" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="31.5" cy="9.5" r="2" fill="#FCD98A" />
      </svg>
      <span className="font-serif text-2xl font-semibold tracking-wide text-white">
        astroo<span className="text-gradient">talkie</span>
      </span>
    </a>
  );
}
