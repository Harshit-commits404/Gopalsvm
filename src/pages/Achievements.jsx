import { useState } from "react";
import { Award, Search, Trophy } from "lucide-react";
import PageHero from "../components/common/PageHero";
import SafeImage from "../components/common/SafeImage";
import SectionHeader from "../components/common/SectionHeader";
import {
  ALUMNI_HONOUR_ROLL,
  CBSE_THREE_YEAR_SUMMARY,
  FEATURED_ALUMNI,
  HISTORICAL_HIGH_SCHOOL_RESULTS,
  HISTORICAL_INTERMEDIATE_RESULTS,
  TOPPERS_2026,
} from "../data/achievements";

export default function Achievements() {
  const [boardTab, setBoardTab] = useState("highSchool");
  const [resultFilter, setResultFilter] = useState("");

  const rows =
    boardTab === "highSchool"
      ? HISTORICAL_HIGH_SCHOOL_RESULTS
      : HISTORICAL_INTERMEDIATE_RESULTS;

  const filteredRows = rows.filter((r) => {
    const q = resultFilter.trim().toLowerCase();
    if (!q) return true;
    return (
      r.session.toLowerCase().includes(q) ||
      r.bestStudent.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <PageHero
        eyebrow="Merit & Legacy"
        title="Achievements, Board Toppers & Alumni"
        description="More than three decades of board excellence (1993–2026) and GSVM alumni serving across IAS, PCS, IITs, DRDO, medicine, and global engineering."
        breadcrumb="Achievements"
      />

      {/* Toppers 2026 */}
      <section className="border-b border-[#d8c0a2] bg-[#faf2e8]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeader
            eyebrow="Academic Session 2026"
            title="High School & Intermediate Board Toppers"
          />

          <div className="mt-8 space-y-10">
            <div>
              <h3 className="font-heading mb-4 flex items-center gap-2 text-base font-semibold text-[#7c2d12]">
                <Trophy className="h-4 w-4 text-[#d9530f]" />
                <span>High School (Class X) Toppers — 2026</span>
              </h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {TOPPERS_2026.highSchool.map((s) => (
                  <div
                    key={s.name}
                    className="overflow-hidden rounded-2xl border border-[#d8c0a2] bg-[#eedcc6]/55"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden bg-[#eedcc6]">
                      <SafeImage
                        src={s.image}
                        alt={s.name}
                        fallbackText={s.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="p-3.5 text-center">
                      <span className="inline-block rounded-full bg-[#eedcc6] px-2.5 py-0.5 text-[11px] font-semibold text-[#d9530f]">
                        {s.rank}
                      </span>
                      <p className="font-heading mt-1.5 text-sm font-semibold text-[#231610]">
                        {s.name}
                      </p>
                      <p className="text-sm font-bold text-[#7c2d12]">
                        {s.percentage}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-heading mb-4 flex items-center gap-2 text-base font-semibold text-[#7c2d12]">
                <Trophy className="h-4 w-4 text-[#d9530f]" />
                <span>Intermediate (Class XII) Toppers — 2026</span>
              </h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                {TOPPERS_2026.intermediate.map((s) => (
                  <div
                    key={s.name}
                    className="overflow-hidden rounded-2xl border border-[#d8c0a2] bg-[#eedcc6]/55"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden bg-[#eedcc6]">
                      <SafeImage
                        src={s.image}
                        alt={s.name}
                        fallbackText={s.name}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="p-3.5 text-center">
                      <span className="inline-block rounded-full bg-[#eedcc6] px-2.5 py-0.5 text-[11px] font-semibold text-[#7c2d12]">
                        {s.rank}
                      </span>
                      <p className="font-heading mt-1.5 text-sm font-semibold text-[#231610]">
                        {s.name}
                      </p>
                      <p className="text-sm font-bold text-[#7c2d12]">
                        {s.percentage}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CBSE Recent 3 Years Pass Summary */}
      <section className="border-b border-[#d8c0a2] bg-[#f6ece0]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeader
            eyebrow="Mandatory Disclosure Metrics"
            title="CBSE Board Results (2023-24 to 2025-26)"
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {[
              { title: "Class X (CBSE Secondary)", data: CBSE_THREE_YEAR_SUMMARY.classX },
              { title: "Class XII (CBSE Senior Secondary)", data: CBSE_THREE_YEAR_SUMMARY.classXII },
            ].map((block) => (
              <div
                key={block.title}
                className="overflow-hidden rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1]"
              >
                <div className="border-b border-[#d8c0a2] bg-[#7c2d12] px-5 py-3 text-white">
                  <h3 className="font-heading text-sm font-semibold">
                    {block.title}
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead className="border-b border-[#d8c0a2] bg-[#eedcc6] text-[11px] font-semibold text-[#5c4638] uppercase">
                      <tr>
                        <th className="px-4 py-3">Year</th>
                        <th className="px-4 py-3">Registered</th>
                        <th className="px-4 py-3">Passed</th>
                        <th className="px-4 py-3">Pass %</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#d8c0a2]">
                      {block.data.map((r) => (
                        <tr key={r.year}>
                          <td className="px-4 py-3 font-semibold text-[#231610]">
                            {r.year}
                          </td>
                          <td className="px-4 py-3 text-[#5c4638]">{r.registered}</td>
                          <td className="px-4 py-3 text-[#5c4638]">{r.passed}</td>
                          <td className="px-4 py-3 font-bold text-[#7c2d12]">
                            {r.percentage}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alumni Spotlight + Honour Roll */}
      <section className="border-b border-[#d8c0a2] bg-[#faf2e8]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeader
            eyebrow="Achievements That Speak"
            title="Our Resplendent Alumni"
            subtitle="Distinguished GSVM graduates serving across administration, research, engineering, medicine, and public institutions."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_ALUMNI.map((al) => (
              <div
                key={`${al.name}-${al.achievement}`}
                className="flex items-center gap-3.5 rounded-xl border border-[#d8c0a2] bg-[#eedcc6]/60 p-3.5"
              >
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#d8c0a2] bg-[#fdf8f1]">
                  <SafeImage
                    src={al.image}
                    alt={al.name}
                    fallbackText={al.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading truncate text-sm font-semibold text-[#231610]">
                    {al.name}
                  </h3>
                  <p className="text-xs font-medium text-[#7c2d12]">
                    {al.achievement}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[#d8c0a2] bg-[#eedcc6]/55 p-6">
            <h3 className="font-heading mb-4 flex items-center gap-2 text-base font-semibold text-[#231610]">
              <Award className="h-4 w-4 text-[#d9530f]" />
              <span>Distinguished Alumni Roll of Honour</span>
            </h3>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {ALUMNI_HONOUR_ROLL.map((entry) => (
                <div
                  key={entry}
                  className="rounded-lg border border-[#d8c0a2] bg-[#fdf8f1] px-3.5 py-2 text-xs font-medium text-[#231610]"
                >
                  {entry}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Historical Board Results Archive (1993 - 2026) */}
      <section className="bg-[#f6ece0]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Three-Decade Record"
              title="Complete Board Examination Archive (1993–2026)"
            />

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-lg border border-[#d8c0a2] bg-[#fdf8f1] p-1">
                <button
                  type="button"
                  onClick={() => setBoardTab("highSchool")}
                  className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    boardTab === "highSchool"
                      ? "bg-[#7c2d12] text-white"
                      : "text-[#5c4638]"
                  }`}
                >
                  High School (1993–2026)
                </button>
                <button
                  type="button"
                  onClick={() => setBoardTab("intermediate")}
                  className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    boardTab === "intermediate"
                      ? "bg-[#7c2d12] text-white"
                      : "text-[#5c4638]"
                  }`}
                >
                  Intermediate (1998–2026)
                </button>
              </div>

              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#5c4638]" />
                <input
                  type="text"
                  value={resultFilter}
                  onChange={(e) => setResultFilter(e.target.value)}
                  placeholder="Filter year or student..."
                  aria-label="Filter board result rows"
                  className="h-9 rounded-lg border border-[#d8c0a2] bg-[#fdf8f1] pr-3 pl-8 text-xs text-[#231610]"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1]">
            <div className="max-h-[540px] overflow-x-auto overflow-y-auto">
              <table className="w-full min-w-[680px] text-left text-xs">
                <thead className="sticky top-0 border-b border-[#d8c0a2] bg-[#3e140e] text-[11px] font-semibold text-white uppercase">
                  <tr>
                    <th className="px-4 py-3">Session</th>
                    <th className="px-4 py-3">Appeared</th>
                    <th className="px-4 py-3">Passed</th>
                    <th className="px-4 py-3">Honoured</th>
                    <th className="px-4 py-3">First Div.</th>
                    <th className="px-4 py-3">State Rank</th>
                    <th className="px-4 py-3">Result %</th>
                    <th className="px-4 py-3">School Topper</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#d8c0a2]">
                  {filteredRows.map((row) => (
                    <tr key={row.session} className="hover:bg-[#eedcc6]/65">
                      <td className="px-4 py-2.5 font-semibold text-[#7c2d12]">
                        {row.session}
                      </td>
                      <td className="px-4 py-2.5">{row.appeared}</td>
                      <td className="px-4 py-2.5">{row.passed}</td>
                      <td className="px-4 py-2.5">{row.honoured}</td>
                      <td className="px-4 py-2.5">{row.first}</td>
                      <td className="px-4 py-2.5">{row.statePos}</td>
                      <td className="px-4 py-2.5 font-semibold text-[#7c2d12]">
                        {row.percentage}
                      </td>
                      <td className="px-4 py-2.5 font-medium text-[#231610]">
                        {row.bestStudent}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
