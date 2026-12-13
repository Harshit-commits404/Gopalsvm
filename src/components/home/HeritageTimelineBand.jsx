import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SCHOOL_INFO } from "../../data/schoolInfo";

export default function HeritageTimelineBand() {
  return (
    <section className="border-b border-[#d8c0a2]/35 bg-[#3e140e] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        {/* Swami Vivekananda Editorial Quote Interlude */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-2">
            <p className="font-mono-tech text-[11px] font-semibold tracking-[0.18em] text-[#fbbf24] uppercase">
              Swami Vivekananda · Vidya Bharati Guiding Ideal
            </p>
            <p className="font-devanagari text-lg leading-relaxed font-medium text-[#faf2e8] sm:text-xl">
              “{SCHOOL_INFO.hindiQuote}”
            </p>
            <p className="font-devanagari text-xs font-semibold text-[#fbbf24]">
              — {SCHOOL_INFO.hindiQuoteAuthor}
            </p>
          </div>

          <Link
            to="/about"
            className="inline-flex shrink-0 items-center gap-2 self-start border border-[#fbbf24]/60 px-4 py-2 text-xs font-bold text-[#faf2e8] transition hover:border-[#d9530f] hover:bg-[#d9530f] lg:self-end"
          >
            <span>Read School History</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Chronological Heritage Timeline */}
        <div className="pt-8">
          <p className="mb-5 font-mono-tech text-[11px] font-semibold tracking-[0.16em] text-[#fbbf24] uppercase">
            Institutional Chronicle (1985 — Present)
          </p>
          <div className="grid gap-6 md:grid-cols-5">
            {SCHOOL_INFO.historicalMilestones.map((item, idx) => (
              <div
                key={item.year}
                className="relative border-l border-[#fbbf24]/45 pl-4 md:border-t md:border-l-0 md:pt-5 md:pl-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 -left-[5px] h-2.5 w-2.5 rounded-full bg-[#fbbf24] md:-top-[5px] md:left-0"
                />
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-2xl font-extrabold text-[#faf2e8]">
                    {item.year}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#fbbf24]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display mt-1 text-xs font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#eedcc6]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
