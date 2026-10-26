import { Star, Quote } from "lucide-react";
import { SectionHeading } from "./Reveal";

const ROW_A = [
  { n: "Priya M.", c: "Mumbai", t: "Acharya Vedanshi read my Rohini Moon so precisely I got goosebumps. Then Pt. Raghav ji confirmed the marriage window — it happened in March." },
  { n: "Arjun K.", c: "Bengaluru", t: "I was sceptical. The career reading told me to wait for Jupiter's transit before switching. Best advice I ignored once and followed the second time." },
  { n: "Sneha R.", c: "Pune", t: "Feels like a private members' club for your soul. Calm, beautiful, no pushy gemstone selling." },
  { n: "Rahul V.", c: "Dubai", t: "Got my invite in 9 days. The video session with Dr. Meera on compatibility saved us months of confusion." },
  { n: "Kavya S.", c: "Hyderabad", t: "The free 5 minutes alone were more personal than any app I've used in years." },
];
const ROW_B = [
  { n: "Vikram J.", c: "Jaipur", t: "Saturn sade-sati alerts with simple remedies — I actually follow them now because they fit my day." },
  { n: "Ananya P.", c: "London", t: "Encrypted, elegant, and the astrologers genuinely listen. Worth the wait for the invite." },
  { n: "Rohit G.", c: "Delhi", t: "My business muhurta was picked here. Launch day was our best ever. Coincidence? I'll take it." },
  { n: "Meenakshi I.", c: "Chennai", t: "Nadi reading in Tamil by a real expert, scheduled within a day. Absolutely world-class." },
  { n: "Farhan A.", c: "Lucknow", t: "Came for curiosity, stayed for clarity. Acharya ji is uncannily kind." },
];

function Card({ n, c, t }: { n: string; c: string; t: string }) {
  return (
    <figure className="glass relative w-[340px] shrink-0 rounded-2xl p-6">
      <Quote className="absolute right-5 top-5 h-6 w-6 text-saffron/25" />
      <div className="flex gap-0.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
        ))}
      </div>
      <blockquote className="mt-3 text-sm leading-relaxed text-white/75">“{t}”</blockquote>
      <figcaption className="mt-4 flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-saffron-gradient font-serif text-sm font-semibold text-white">{n[0]}</div>
        <div>
          <div className="text-sm font-semibold text-white">{n}</div>
          <div className="text-xs text-white/45">{c} · Verified member</div>
        </div>
      </figcaption>
    </figure>
  );
}

function Row({ items, reverse }: { items: typeof ROW_A; reverse?: boolean }) {
  return (
    <div className="mask-fade-x group flex overflow-hidden">
      <div className={`flex w-max gap-5 pr-5 animate-marquee group-hover:[animation-play-state:paused] ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {[...items, ...items].map((x, i) => (
          <Card key={i} {...x} />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="stories" className="relative py-28 sm:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Seeker stories"
          title={
            <>
              Trusted by <span className="text-gradient italic">5 crore+</span> seekers
            </>
          }
          sub="Real words from members across 140+ countries."
        />
      </div>
      <div className="mt-14 space-y-5">
        <Row items={ROW_A} />
        <Row items={ROW_B} reverse />
      </div>
    </section>
  );
}
