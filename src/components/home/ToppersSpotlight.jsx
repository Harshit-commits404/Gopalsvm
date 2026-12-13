import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Award } from "lucide-react";
import SafeImage from "../common/SafeImage";
import SectionHeader from "../common/SectionHeader";
import { CBSE_THREE_YEAR_SUMMARY, TOPPERS_2026 } from "../../data/achievements";

export default function ToppersSpotlight() {
  const [wing, setWing] = useState("highSchool");
  const list = TOPPERS_2026[wing] || TOPPERS_2026.highSchool;
  const rankOne = list[0];
  const others = list.slice(1);
  const cbseLatest =
    wing === "highSchool"
      ? CBSE_THREE_YEAR_SUMMARY.classX
      : CBSE_THREE_YEAR_SUMMARY.classXII;

  return (
    <section className="border-b border-[#d8c0a2] bg-[#faf2e8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Academic Honour Roll · 2026"
            title="Board Toppers & Institutional Merit"
            subtitle="Celebrating Class X and Class XII merit holders alongside verified CBSE three-year board performance."
          />

          <div className="inline-flex self-start rounded-full border border-[#d8c0a2] bg-[#fdf8f1] p-1">
            <button
              type="button"
              onClick={() => setWing("highSchool")}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
                wing === "highSchool"
                  ? "bg-[#7c2d12] text-white"
                  : "text-[#5c4638] hover:text-[#231610]"
              }`}
            >
              High School (Class X)
            </button>
            <button
              type="button"
              onClick={() => setWing("intermediate")}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
                wing === "intermediate"
                  ? "bg-[#7c2d12] text-white"
                  : "text-[#5c4638] hover:text-[#231610]"
              }`}
            >
              Intermediate (Class XII)
            </button>
          </div>
        </div>

        {/* Asymmetric Editorial Showcase: Rank I Feature + Rank II-V Strip */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Rank I Editorial Feature */}
          {rankOne && (
            <div className="overflow-hidden rounded-3xl border border-[#d8c0a2] bg-[#fdf8f1] shadow-sm lg:col-span-5">
              <div className="grid h-full sm:grid-cols-12">
                <div className="aspect-[4/5] overflow-hidden bg-[#eedcc6] sm:col-span-6 sm:aspect-auto">
                  <SafeImage
                    src={rankOne.image}
                    alt={`${rankOne.name} — ${rankOne.percentage}`}
                    fallbackText={rankOne.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-6">
                  <div>
                    <span className="inline-flex items-center gap-1 bg-[#7c2d12] px-2.5 py-1 font-mono-tech text-[10px] font-bold tracking-wider text-white uppercase">
                      <Award className="h-3 w-3 text-[#fbbf24]" />
                      {rankOne.rank} Scholar
                    </span>
                    <p className="font-display mt-4 text-4xl font-extrabold text-[#d9530f]">
                      {rankOne.percentage}
                    </p>
                    <h3 className="font-display mt-1 text-lg font-bold text-[#231610]">
                      {rankOne.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#5c4638]">
                      {wing === "highSchool"
                        ? "CBSE High School (Class X) — 2026"
                        : "CBSE Intermediate (Class XII) — 2026"}
                    </p>
                  </div>

                  {/* Verified CBSE 3-year trend */}
                  <div className="mt-6 border-t border-[#d8c0a2] pt-4">
                    <p className="font-mono-tech text-[10px] font-bold tracking-wider text-[#7c2d12] uppercase">
                      CBSE Pass % (Last 3 Sessions)
                    </p>
                    <div className="mt-2 space-y-1.5">
                      {cbseLatest.map((row) => (
                        <div
                          key={row.year}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="text-[#5c4638]">{row.year}</span>
                          <span className="font-mono-tech font-bold text-[#7c2d12]">
                            {row.percentage}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Rank II - V Merit Column Grid */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-7">
            {others.map((student) => (
              <div
                key={`${wing}-${student.name}`}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#d8c0a2]/80 bg-[#fdf8f1] transition hover:-translate-y-0.5 hover:border-[#7c2d12] hover:shadow-md"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#eedcc6]">
                  <SafeImage
                    src={student.image}
                    alt={`${student.name} — ${student.percentage}`}
                    fallbackText={student.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-3.5 text-center">
                  <div>
                    <span className="inline-block border border-[#d8c0a2] bg-[#eedcc6] px-2 py-0.5 font-mono-tech text-[10px] font-bold text-[#7c2d12] uppercase">
                      {student.rank}
                    </span>
                    <h3 className="font-display mt-1.5 text-xs font-bold text-[#231610] sm:text-sm">
                      {student.name}
                    </h3>
                  </div>
                  <p className="mt-1 font-display text-sm font-extrabold text-[#d9530f]">
                    {student.percentage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <Link
            to="/achievements"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7c2d12] hover:text-[#d9530f] hover:underline"
          >
            <span>Explore Full Board Archive (1993–2026) &amp; Alumni Roll</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
