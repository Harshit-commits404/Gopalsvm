import { useMemo, useState } from "react";
import { Download, ExternalLink, FileText, PlayCircle, Search, ShieldCheck } from "lucide-react";
import PageHero from "../components/common/PageHero";
import SectionHeader from "../components/common/SectionHeader";
import { SCHOOL_INFO } from "../data/schoolInfo";
import { TEACHING_STAFF_STRENGTH } from "../data/academics";
import {
  DISCLOSURE_GENERAL_INFO,
  DISCLOSURE_INFRASTRUCTURE,
  DOCUMENT_CATEGORIES,
  OFFICIAL_DOCUMENTS,
} from "../data/downloads";

export default function Downloads() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filteredDocs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OFFICIAL_DOCUMENTS.filter((doc) => {
      if (category !== "All" && doc.category !== category) return false;
      if (
        q &&
        !doc.title.toLowerCase().includes(q) &&
        !doc.section.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, query]);

  return (
    <div>
      <PageHero
        eyebrow="Official Records & CBSE Appendix-IX"
        title="Downloads & Mandatory Public Disclosure"
        description="Official school certificates, SARAS 5.0 mandatory disclosure tables, fee schedules, academic booklists, staff lists, and vehicle routes."
        breadcrumb="Downloads & Disclosure"
      />

      {/* Document Repository */}
      <section className="border-b border-[#d8c0a2] bg-[#f6ece0]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Official PDFs"
              title="Downloadable Documents & Certificates"
              subtitle="Direct links to official PDFs hosted on gopalsvm.org."
            />

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5c4638]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search certificates, booklists..."
                aria-label="Search documents"
                className="h-10 w-full rounded-xl border border-[#d8c0a2] bg-[#fdf8f1] pr-3 pl-9 text-xs text-[#231610]"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {DOCUMENT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? "bg-[#7c2d12] text-white"
                    : "border border-[#d8c0a2] bg-[#fdf8f1] text-[#5c4638] hover:text-[#231610]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDocs.map((doc) => (
              <a
                key={doc.id}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl border border-[#d8c0a2] bg-[#fdf8f1] p-4 transition hover:border-[#682d36] hover:shadow-sm"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eedcc6] text-[#7c2d12]">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#d9530f]">
                      {doc.section}
                    </p>
                    <h3 className="font-heading mt-0.5 text-sm font-semibold text-[#231610] group-hover:text-[#d9530f]">
                      {doc.title}
                    </h3>
                  </div>
                </div>
                <Download className="h-4 w-4 shrink-0 text-[#5c4638] group-hover:text-[#d9530f]" />
              </a>
            ))}
          </div>

          <div
            id="transport"
            className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] p-5"
          >
            <div>
              <h3 className="font-heading text-base font-semibold text-[#231610]">
                Transfer Certificates &amp; Vehicle Route Portals
              </h3>
              <p className="mt-1 text-xs text-[#5c4638]">
                Search issued student TCs on the school portal or download the
                Raebareli bus route timetable PDF.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={SCHOOL_INFO.externalLinks.tcPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#d8c0a2] bg-[#eedcc6] px-3.5 py-2 text-xs font-semibold text-[#7c2d12] hover:bg-[#d9530f] hover:text-white"
              >
                <span>Issued TC Search Portal</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href="http://www.gopalsvm.org/wp-content/uploads/2022/03/वाहन-रूट.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#3e140e] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#3e140e]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Bus Route &amp; Timing (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CBSE Mandatory Public Disclosure Tables */}
      <section id="disclosure" className="scroll-mt-28 bg-[#faf2e8]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeader
            eyebrow="Appendix-IX (Revised Format)"
            title="Mandatory Public Disclosure Summary"
            subtitle="Verified institutional details across General Information, Teaching Staff Strength, and School Infrastructure."
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {/* Section A: General Info */}
            <div className="overflow-hidden rounded-2xl border border-[#d8c0a2]">
              <div className="flex items-center gap-2 bg-[#7c2d12] px-5 py-3 text-white">
                <ShieldCheck className="h-4 w-4 text-[#fbbf24]" />
                <h3 className="font-heading text-sm font-semibold">
                  A. General Information
                </h3>
              </div>
              <dl className="divide-y divide-[#d8c0a2] text-xs sm:text-sm">
                {DISCLOSURE_GENERAL_INFO.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 px-5 py-3 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="font-semibold text-[#5c4638] sm:col-span-5">
                      {row.label}
                    </dt>
                    <dd className="font-medium text-[#231610] sm:col-span-7">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Section D & E: Teaching Staff & Infrastructure */}
            <div className="space-y-6">
              <div className="overflow-hidden rounded-2xl border border-[#d8c0a2]">
                <div className="bg-[#3e140e] px-5 py-3 text-white">
                  <h3 className="font-heading text-sm font-semibold">
                    D. Staff (Teaching)
                  </h3>
                </div>
                <dl className="divide-y divide-[#d8c0a2] text-xs sm:text-sm">
                  <div className="flex justify-between gap-4 px-5 py-2.5">
                    <dt className="font-semibold text-[#5c4638]">Principal</dt>
                    <dd className="text-right font-medium text-[#231610]">
                      01 · {TEACHING_STAFF_STRENGTH.principal}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 px-5 py-2.5">
                    <dt className="font-semibold text-[#5c4638]">Vice Principal</dt>
                    <dd className="text-right font-medium text-[#231610]">
                      01 · {TEACHING_STAFF_STRENGTH.vicePrincipal}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 px-5 py-2.5">
                    <dt className="font-semibold text-[#5c4638]">Headmistress</dt>
                    <dd className="text-right font-medium text-[#231610]">
                      01 · {TEACHING_STAFF_STRENGTH.headmistress}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 px-5 py-2.5">
                    <dt className="font-semibold text-[#5c4638]">
                      Total Teachers (PGT / TGT / PRT)
                    </dt>
                    <dd className="font-semibold text-[#7c2d12]">
                      {TEACHING_STAFF_STRENGTH.totalTeachers} ({TEACHING_STAFF_STRENGTH.pgt} /{" "}
                      {TEACHING_STAFF_STRENGTH.tgt} / {TEACHING_STAFF_STRENGTH.prt})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 px-5 py-2.5">
                    <dt className="font-semibold text-[#5c4638]">
                      Special Educator &amp; Counsellor
                    </dt>
                    <dd className="text-right text-xs font-medium text-[#231610]">
                      {TEACHING_STAFF_STRENGTH.specialEducator} /{" "}
                      {TEACHING_STAFF_STRENGTH.counsellor}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#d8c0a2]">
                <div className="flex items-center justify-between bg-[#3e140e] px-5 py-3 text-white">
                  <h3 className="font-heading text-sm font-semibold">
                    E. School Infrastructure
                  </h3>
                  <a
                    href={SCHOOL_INFO.externalLinks.youtubeInspection}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded bg-[#b86f50] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#b86f50]"
                  >
                    <PlayCircle className="h-3.5 w-3.5" />
                    <span>Inspection Video</span>
                  </a>
                </div>
                <dl className="divide-y divide-[#d8c0a2] text-xs sm:text-sm">
                  {DISCLOSURE_INFRASTRUCTURE.map((row) => (
                    <div
                      key={row.label}
                      className="flex justify-between gap-4 px-5 py-2.5"
                    >
                      <dt className="font-semibold text-[#5c4638]">
                        {row.label}
                      </dt>
                      <dd className="text-right font-medium text-[#231610]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
