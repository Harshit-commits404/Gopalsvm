import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search, Users } from "lucide-react";
import SafeImage from "../common/SafeImage";
import SectionHeader from "../common/SectionHeader";
import { FACULTY_ROSTER } from "../../data/faculty";
import { TEACHING_STAFF_STRENGTH } from "../../data/academics";

const WING_TABS = [
  "All",
  "Administration",
  "PGT",
  "TGT",
  "PRT",
  "Sports & Physical Education",
  "GHOSH",
];

export default function FacultySpotlight() {
  const [wing, setWing] = useState("All");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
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
        !(member.qualification || "").toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [wing, query]);

  const isFiltered = wing !== "All" || query.trim().length > 0;
  const visible =
    isFiltered || showAll ? filtered : filtered.slice(0, 8);

  return (
    <section
      id="faculty"
      className="scroll-mt-28 border-b border-[#d8c0a2] bg-[#faf2e8]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Educators & Mentors"
            title="Faculty & Academic Staff"
            subtitle={`${TEACHING_STAFF_STRENGTH.totalTeachers} CBSE-reported educators (${TEACHING_STAFF_STRENGTH.pgt} PGT · ${TEACHING_STAFF_STRENGTH.tgt} TGT · ${TEACHING_STAFF_STRENGTH.prt} PRT) · Teacher-Section Ratio ${TEACHING_STAFF_STRENGTH.sectionRatio}.`}
          />

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5c4638]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search teacher, subject..."
                aria-label="Search faculty roster"
                className="h-9 w-full border border-[#d8c0a2] bg-[#fdf8f1] pr-3 pl-9 text-xs text-[#231610] placeholder:text-[#5c4638] focus:border-[#7c2d12] focus:outline-none"
              />
            </div>

            <Link
              to="/academics#faculty"
              className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 border border-[#d8c0a2] bg-[#eedcc6] px-3.5 text-xs font-bold text-[#7c2d12] transition hover:border-[#7c2d12] hover:bg-[#7c2d12] hover:text-white"
            >
              <span>Full Directory</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* CBSE Staff Strength Summary Strip */}
        <div className="mt-6 grid grid-cols-2 divide-y divide-[#d8c0a2]/70 overflow-hidden rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-3.5 sm:p-4">
            <p className="font-mono-tech text-[10px] font-semibold tracking-wider text-[#5c4638] uppercase">
              Total CBSE Faculty
            </p>
            <p className="font-display mt-0.5 text-xl font-extrabold text-[#7c2d12]">
              {TEACHING_STAFF_STRENGTH.totalTeachers} Educators
            </p>
          </div>
          <div className="border-l border-[#d8c0a2] p-3.5 sm:border-l-0 sm:p-4">
            <p className="font-mono-tech text-[10px] font-semibold tracking-wider text-[#5c4638] uppercase">
              Post Graduate (PGT)
            </p>
            <p className="font-display mt-0.5 text-xl font-extrabold text-[#231610]">
              {TEACHING_STAFF_STRENGTH.pgt} Teachers
            </p>
          </div>
          <div className="p-3.5 sm:p-4">
            <p className="font-mono-tech text-[10px] font-semibold tracking-wider text-[#5c4638] uppercase">
              Trained Graduate (TGT)
            </p>
            <p className="font-display mt-0.5 text-xl font-extrabold text-[#231610]">
              {TEACHING_STAFF_STRENGTH.tgt} Teachers
            </p>
          </div>
          <div className="border-l border-[#d8c0a2] p-3.5 sm:border-l-0 sm:p-4">
            <p className="font-mono-tech text-[10px] font-semibold tracking-wider text-[#5c4638] uppercase">
              Primary (PRT)
            </p>
            <p className="font-display mt-0.5 text-xl font-extrabold text-[#d9530f]">
              {TEACHING_STAFF_STRENGTH.prt} Teachers
            </p>
          </div>
        </div>

        {/* Architectural Wing Filter Tabs */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {WING_TABS.map((tab) => {
            const active = wing === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setWing(tab);
                  setShowAll(false);
                }}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold uppercase transition ${
                  active
                    ? "border-[#7c2d12] bg-[#7c2d12] text-white"
                    : "border-[#d8c0a2] bg-[#fdf8f1] text-[#231610] hover:border-[#7c2d12] hover:bg-[#eedcc6]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* GHOSH Wing Feature Strip (Visible under GHOSH wing tab) */}
        {wing === "GHOSH" && (
          <div className="mt-6 grid overflow-hidden rounded-2xl border border-[#d8c0a2] bg-[#3e140e] text-white md:grid-cols-12">
            <div className="aspect-[727/362] overflow-hidden bg-[#7c2d12] md:col-span-6">
              <SafeImage
                src="http://www.gopalsvm.org/wp-content/uploads/2025/02/IMG_7107_1.jpg"
                alt="Gopal Saraswati Vidya Mandir GHOSH Wing"
                eager
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-6">
              <div>
                <span className="font-mono-tech text-[10px] font-bold tracking-[0.14em] text-[#fbbf24] uppercase">
                  Vidya Bharati Ceremonial Ensemble
                </span>
                <h3 className="font-display mt-1.5 text-xl font-bold text-white">
                  GSVM GHOSH Wing
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#eedcc6] sm:text-sm">
                  The student GHOSH wing leads ceremonial processions, flag hoisting,
                  and national celebrations through synchronized drum, flute, and
                  bugle formations.
                </p>
              </div>
              <div className="mt-4 border-t border-white/15 pt-3">
                <Link
                  to="/activities"
                  className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-[#fbbf24] hover:underline"
                >
                  <span>Explore GHOSH &amp; Campus Wings</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Portrait Grid */}
        {filtered.length === 0 ? (
          <div className="mt-6 border border-[#d8c0a2] bg-[#fdf8f1] p-10 text-center">
            <Users className="mx-auto h-7 w-7 text-[#5c4638]" />
            <p className="mt-2 text-sm font-bold text-[#231610]">
              No faculty members match your search
            </p>
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {visible.map((member, idx) => (
                <article
                  key={`${member.name}-${idx}`}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#d8c0a2]/80 bg-[#fdf8f1] shadow-2xs transition hover:-translate-y-0.5 hover:border-[#7c2d12] hover:shadow-md"
                >
                  <div className="relative aspect-[4/4.4] w-full overflow-hidden border-b border-[#d8c0a2] bg-[#eedcc6]">
                    <SafeImage
                      src={member.image}
                      alt={`${member.name} — ${member.designation}`}
                      fallbackText={member.name}
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute top-2 left-2 bg-[#3e140e]/90 px-2 py-0.5 font-mono-tech text-[10px] font-bold tracking-wider text-[#fbbf24] uppercase">
                      {member.wing}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#231610]">
                        {member.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-[#7c2d12]">
                        {member.designation}
                      </p>
                    </div>
                    {member.qualification && (
                      <p className="mt-2 border-t border-[#d8c0a2]/60 pt-2 font-mono-tech text-[11px] text-[#5c4638]">
                        {member.qualification}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {!isFiltered && filtered.length > 8 && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#d8c0a2] pt-5">
                <p className="font-mono-tech text-xs text-[#5c4638]">
                  Showing {visible.length} of {filtered.length} pictured faculty &amp; staff members
                </p>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowAll((s) => !s)}
                    className="cursor-pointer border border-[#7c2d12] bg-[#eedcc6] px-4 py-2 text-xs font-bold text-[#7c2d12] transition hover:bg-[#7c2d12] hover:text-white"
                  >
                    {showAll
                      ? "Show Featured 8"
                      : `View All ${filtered.length} Staff Photos`}
                  </button>
                  <Link
                    to="/academics#faculty"
                    className="inline-flex items-center gap-1.5 bg-[#d9530f] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#b43f09]"
                  >
                    <span>Academics Page Roster</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
