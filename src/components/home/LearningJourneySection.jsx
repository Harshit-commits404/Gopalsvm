import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import SectionHeader from "../common/SectionHeader";
import { CURRICULUM_LEVELS, PENTASTICH_METHOD } from "../../data/academics";

export default function LearningJourneySection() {
  const [selectedIdx, setSelectedIdx] = useState(2);

  return (
    <section className="border-b border-[#d8c0a2]/70 bg-[#faf2e8]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <SectionHeader
          eyebrow="The GSVM Learning Journey"
          title="Every Stage Structured for Purposeful Growth"
          subtitle="A cohesive bilingual CBSE academic progression pairing conceptual depth, laboratory practice, and character building across three divisions."
          action={
            <Link
              to="/academics"
              className="inline-flex items-center gap-2 rounded-full border border-[#d8c0a2] bg-[#fdf8f1] px-5 py-2.5 text-xs font-bold text-[#7c2d12] transition hover:border-[#7c2d12] hover:bg-[#7c2d12] hover:text-white"
            >
              <span>Explore Academics</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        {/* Smooth Rounded ISB-Style Division Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {CURRICULUM_LEVELS.map((stage, idx) => {
            const isSelected = selectedIdx === idx;
            const subjects = stage.subjects
              ? stage.subjects
              : [...(stage.compulsory || []), ...(stage.optional || [])];

            return (
              <div
                key={stage.level}
                onClick={() => setSelectedIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedIdx(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                className={`group flex cursor-pointer flex-col justify-between rounded-3xl p-7 transition-all duration-300 sm:p-8 ${
                  isSelected
                    ? "bg-[#3e140e] text-white shadow-2xl ring-2 ring-[#d9530f]"
                    : "border border-[#d8c0a2]/80 bg-[#fdf8f1] text-[#231610] shadow-sm hover:-translate-y-1 hover:shadow-xl"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono-tech text-xs font-bold tracking-wider uppercase ${
                        isSelected ? "text-[#fbbf24]" : "text-[#d9530f]"
                      }`}
                    >
                      Division {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 font-mono-tech text-[10px] font-bold uppercase ${
                        isSelected
                          ? "bg-white/15 text-[#fbbf24]"
                          : "bg-[#eedcc6] text-[#7c2d12]"
                      }`}
                    >
                      {stage.classes}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-extrabold tracking-tight">
                    {stage.level}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isSelected ? "text-[#eedcc6]" : "text-[#5c4638]"
                    }`}
                  >
                    {stage.description}
                  </p>

                  <p
                    className={`mt-5 text-xs leading-relaxed font-medium ${
                      isSelected ? "text-[#faf2e8]/90" : "text-[#7c2d12]"
                    }`}
                  >
                    {subjects.join(" · ")}
                  </p>
                </div>

                <div
                  className={`mt-7 flex items-center justify-between border-t pt-4 text-xs font-bold ${
                    isSelected ? "border-white/15" : "border-[#d8c0a2]/70"
                  }`}
                >
                  <span
                    className={
                      isSelected ? "text-[#eedcc6]/75" : "text-[#5c4638]"
                    }
                  >
                    CBSE Framework
                  </span>
                  <Link
                    to="/academics"
                    onClick={(e) => e.stopPropagation()}
                    className={`inline-flex items-center gap-1.5 ${
                      isSelected
                        ? "text-[#fbbf24] hover:underline"
                        : "text-[#d9530f] hover:underline"
                    }`}
                  >
                    <span>View Curriculum</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean 5-Step Classroom Methodology Strip */}
        <div className="mt-10 rounded-3xl border border-[#d8c0a2]/80 bg-[#fdf8f1] p-6 sm:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#d8c0a2]/60 pb-3.5">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-bold tracking-[0.16em] text-[#7c2d12] uppercase">
              <BookOpen className="h-4 w-4 text-[#d9530f]" />
              <span>Five-Step Classroom Teaching Methodology</span>
            </div>
            <span className="font-mono-tech text-[11px] font-semibold text-[#5c4638]">
              Structured Teaching → Swadhyay
            </span>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PENTASTICH_METHOD.map((m) => (
              <div key={m.step} className="space-y-1.5">
                <p className="font-display text-xs font-extrabold text-[#7c2d12]">
                  {m.step}
                </p>
                <p className="text-xs leading-relaxed text-[#5c4638]">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
