import { useMemo, useState } from "react";
import { CheckCircle2, Search, Users } from "lucide-react";
import PageHero from "../components/common/PageHero";
import SafeImage from "../components/common/SafeImage";
import SectionHeader from "../components/common/SectionHeader";
import {
  CURRICULUM_LEVELS,
  INFRASTRUCTURE_FACILITIES,
  PENTAGONAL_EDUCATION,
  PENTASTICH_METHOD,
  SALIENT_FEATURES,
  TEACHING_STAFF_STRENGTH,
} from "../data/academics";
import { FACULTY_ROSTER } from "../data/faculty";

const FACULTY_WINGS = ["All", "Administration", "PGT", "TGT", "PRT", "Sports & Physical Education", "GHOSH"];

export default function Academics() {
  const [wing, setWing] = useState("All");
  const [query, setQuery] = useState("");

  const filteredFaculty = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FACULTY_ROSTER.filter((member) => {
      if (wing === "GHOSH") {
        const isGhosh =
          member.wing === "GHOSH" ||
          member.designation.toLowerCase().includes("music");
        if (!isGhosh) return false;
      } else if (wing !== "All" && member.wing !== wing) {
        return false;
      }
      if (
        q &&
        !member.name.toLowerCase().includes(q) &&
        !member.designation.toLowerCase().includes(q) &&
        !member.qualification.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [wing, query]);

  return (
    <div>
      <PageHero
        eyebrow="Academics & Faculty"
        title="Curriculum, Pedagogy & Campus Resources"
        description="Affiliated to C.B.S.E., New Delhi (Affiliation No. 2132191) with bilingual instruction across Junior, High School, and Intermediate levels."
        breadcrumb="Academics"
      />

      {/* Curriculum Levels */}
      <section className="border-b border-[#d8c0a2] bg-[#faf2e8]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeader
            eyebrow="Academic Structure"
            title="Teaching Subjects Across School Stages"
            subtitle="Structured instruction from foundational literacy and Sanskrit through Senior Secondary Science, Mathematics, Commerce, and Computing."
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {CURRICULUM_LEVELS.map((lvl) => (
              <div
                key={lvl.level}
                className="flex flex-col rounded-2xl border border-[#d8c0a2] bg-[#eedcc6]/60 p-6"
              >
                <span className="inline-block self-start rounded-full bg-[#7c2d12] px-3 py-0.5 text-[11px] font-semibold text-white">
                  {lvl.classes}
                </span>
                <h3 className="font-heading mt-3 text-lg font-semibold text-[#231610]">
                  {lvl.level}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5c4638]">
                  {lvl.description}
                </p>

                {lvl.subjects && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {lvl.subjects.map((subj) => (
                      <span
                        key={subj}
                        className="rounded-md border border-[#d8c0a2] bg-[#fdf8f1] px-2.5 py-1 text-xs font-medium text-[#231610]"
                      >
                        {subj}
                      </span>
                    ))}
                  </div>
                )}

                {lvl.compulsory && (
                  <div className="mt-4 space-y-3">
                    <div>
                      <p className="text-[11px] font-semibold text-[#7c2d12] uppercase">
                        Compulsory
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {lvl.compulsory.map((subj) => (
                          <span
                            key={subj}
                            className="rounded-md border border-[#d8c0a2] bg-[#fdf8f1] px-2.5 py-1 text-xs font-medium text-[#231610]"
                          >
                            {subj}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold text-[#7c2d12] uppercase">
                        Optional
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {lvl.optional.map((subj) => (
                          <span
                            key={subj}
                            className="rounded-md border border-[#d8c0a2] bg-[#eedcc6] px-2.5 py-1 text-xs font-medium text-[#7c2d12]"
                          >
                            {subj}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pedagogy & Salient Features */}
      <section className="border-b border-[#d8c0a2] bg-[#f6ece0]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] p-6">
                <p className="text-xs font-semibold tracking-wider text-[#d9530f] uppercase">
                  Holistic Framework
                </p>
                <h3 className="font-heading mt-1 text-lg font-semibold text-[#231610]">
                  Pentagonal Education System
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {PENTAGONAL_EDUCATION.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#231610]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#7c2d12]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] p-6">
                <p className="text-xs font-semibold tracking-wider text-[#7c2d12] uppercase">
                  Classroom Methodology
                </p>
                <h3 className="font-heading mt-1 text-lg font-semibold text-[#231610]">
                  Pentastich Teaching Method
                </h3>
                <div className="mt-4 space-y-3">
                  {PENTASTICH_METHOD.map((m) => (
                    <div key={m.step}>
                      <p className="text-sm font-semibold text-[#231610]">
                        {m.step}
                      </p>
                      <p className="text-xs text-[#5c4638]">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] p-6 sm:p-8 lg:col-span-7">
              <SectionHeader
                eyebrow="Academic Environment"
                title="Salient Features of GSVM"
              />
              <ul className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {SALIENT_FEATURES.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 rounded-xl border border-[#d8c0a2] bg-[#eedcc6]/60 p-3.5 text-xs leading-relaxed text-[#231610]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7c2d12]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section
        id="facilities"
        className="scroll-mt-28 border-b border-[#d8c0a2] bg-[#faf2e8]"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeader
            eyebrow="Infrastructure"
            title="Laboratories, Library, Playground & Hostel"
            subtitle="Authentic photographs of our campus facilities verified under CBSE Appendix-IX."
          />

          <div className="mt-8 space-y-6">
            {INFRASTRUCTURE_FACILITIES.map((fac) => (
              <div
                key={fac.id}
                className="grid overflow-hidden rounded-2xl border border-[#d8c0a2] bg-[#eedcc6]/45 lg:grid-cols-12"
              >
                <div className="bg-[#eedcc6] lg:col-span-5">
                  <div className="aspect-[16/10] h-full w-full overflow-hidden">
                    <SafeImage
                      src={fac.image}
                      alt={fac.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex flex-col justify-center space-y-3 p-6 lg:col-span-7 sm:p-8">
                  <p className="text-xs font-semibold tracking-wider text-[#7c2d12] uppercase">
                    {fac.spec}
                  </p>
                  <h3 className="font-heading text-xl font-semibold text-[#231610]">
                    {fac.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5c4638]">
                    {fac.summary}
                  </p>

                  {fac.secondaryImages && (
                    <div className="grid grid-cols-2 gap-3 pt-2 sm:max-w-md">
                      {fac.secondaryImages.map((sub) => (
                        <div
                          key={sub.label}
                          className="overflow-hidden rounded-xl border border-[#d8c0a2] bg-[#fdf8f1]"
                        >
                          <div className="aspect-[16/10] overflow-hidden">
                            <SafeImage
                              src={sub.url}
                              alt={sub.label}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <p className="px-2.5 py-1.5 text-[11px] font-semibold text-[#231610]">
                            {sub.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Directory */}
      <section id="faculty" className="scroll-mt-28 bg-[#f6ece0]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Educators & Mentors"
              title="Faculty & Teaching Staff"
              subtitle={`${TEACHING_STAFF_STRENGTH.totalTeachers} CBSE-reported educators (${TEACHING_STAFF_STRENGTH.pgt} PGT, ${TEACHING_STAFF_STRENGTH.tgt} TGT, ${TEACHING_STAFF_STRENGTH.prt} PRT) · Teacher-Section Ratio ${TEACHING_STAFF_STRENGTH.sectionRatio}.`}
            />

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5c4638]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search teacher, subject, degree..."
                aria-label="Search faculty roster"
                className="h-10 w-full rounded-xl border border-[#d8c0a2] bg-[#fdf8f1] pr-3 pl-9 text-xs text-[#231610] placeholder:text-[#5c4638] focus:border-[#7c2d12]"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {FACULTY_WINGS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setWing(tab)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  wing === tab
                    ? "bg-[#7c2d12] text-white"
                    : "border border-[#d8c0a2] bg-[#fdf8f1] text-[#5c4638] hover:border-[#7c2d12] hover:text-[#231610]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {filteredFaculty.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] p-10 text-center">
              <Users className="mx-auto h-7 w-7 text-[#5c4638]" />
              <p className="mt-2 text-sm font-semibold text-[#231610]">
                No faculty members match your search
              </p>
            </div>
          ) : (
            <div className="mt-6 grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredFaculty.map((member, idx) => (
                <div
                  key={`${member.name}-${idx}`}
                  className="flex items-center gap-3.5 rounded-xl border border-[#d8c0a2] bg-[#fdf8f1] p-3.5 transition hover:border-[#7c2d12]"
                >
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg border border-[#d8c0a2] bg-[#eedcc6]">
                    <SafeImage
                      src={member.image}
                      alt={member.name}
                      fallbackText={member.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading truncate text-sm font-semibold text-[#231610]">
                      {member.name}
                    </h3>
                    <p className="truncate text-xs font-medium text-[#7c2d12]">
                      {member.designation}
                    </p>
                    {member.qualification && (
                      <p className="mt-0.5 truncate text-[11px] text-[#5c4638]">
                        {member.qualification}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
