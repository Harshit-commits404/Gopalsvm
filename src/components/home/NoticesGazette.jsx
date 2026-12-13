import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Calendar,
  Download,
  ExternalLink,
  FileText,
  ShieldCheck,
} from "lucide-react";
import SectionHeader from "../common/SectionHeader";
import { NOTICES_LIST } from "../../data/notices";
import { QUICK_ACCESS_LINKS } from "../../data/navigation";

const NOTICE_FILTERS = ["All", "Admissions", "Recruitment", "Calendar", "Book List"];

export default function NoticesGazette() {
  const [filter, setFilter] = useState("All");
  const visibleNotices =
    filter === "All"
      ? NOTICES_LIST.slice(0, 6)
      : NOTICES_LIST.filter((n) => n.category === filter).slice(0, 6);

  return (
    <section className="border-b border-[#d8c0a2] bg-[#f6ece0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Broadsheet Bulletin */}
          <div className="space-y-6 lg:col-span-8">
            <SectionHeader
              eyebrow="Institutional Gazette"
              title="Latest Circulars & Academic Notices"
              subtitle="Direct announcements, 2026 class booklists, academic calendar, and official admission notices."
              action={
                <Link
                  to="/notices"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7c2d12] hover:text-[#d9530f] hover:underline"
                >
                  <span>Full Notice Archive</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              }
            />

            {/* Architectural Inline Category Filter Strip */}
            <div className="flex flex-wrap gap-1.5">
              {NOTICE_FILTERS.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold uppercase transition ${
                      active
                        ? "border-[#7c2d12] bg-[#7c2d12] text-white"
                        : "border-[#d8c0a2] bg-[#fdf8f1] text-[#231610] hover:border-[#7c2d12] hover:bg-[#eedcc6]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1]">
              <div className="divide-y divide-[#d8c0a2]">
                {visibleNotices.map((item, idx) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between gap-3 px-4 py-4 transition hover:bg-[#faf2e8] sm:flex-row sm:items-center sm:px-6"
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      <span className="font-mono-tech hidden pt-0.5 text-base font-bold text-[#7c2d12] sm:inline">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono-tech text-[11px] font-bold tracking-wider text-[#d9530f] uppercase">
                            {item.category}
                          </span>
                          <span className="text-[#d8c0a2]">·</span>
                          <span className="inline-flex items-center gap-1 text-xs text-[#5c4638]">
                            <Calendar className="h-3 w-3 text-[#7c2d12]" />
                            {item.date}
                          </span>
                        </div>
                        <h3 className="font-display text-sm font-bold text-[#231610] sm:text-[15px]">
                          {item.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-[#5c4638]">
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      {item.documentUrl && (
                        <a
                          href={item.documentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-[#d8c0a2] bg-[#eedcc6] px-3 py-1.5 text-xs font-bold text-[#7c2d12] transition hover:border-[#7c2d12] hover:bg-[#7c2d12] hover:text-white"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>PDF</span>
                        </a>
                      )}
                      {item.externalUrl && (
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-[#d9530f] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#b43f09]"
                        >
                          <span>Portal</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Right Quick Index & CBSE Vault */}
          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] p-6">
              <p className="font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-[#d9530f] uppercase">
                Quick Directory
              </p>
              <h3 className="font-display mt-1 text-lg font-bold text-[#231610]">
                Parent &amp; Student Portals
              </h3>
              <div className="mt-4 divide-y divide-[#d8c0a2]">
                {QUICK_ACCESS_LINKS.map((q) => (
                  <Link
                    key={q.to}
                    to={q.to}
                    className="group flex items-center justify-between gap-3 py-3 transition first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-bold text-[#231610] group-hover:text-[#7c2d12]">
                        {q.label}
                      </p>
                      <p className="text-xs text-[#5c4638]">{q.desc}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[#d9530f] transition-transform group-hover:translate-x-1" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#3e140e] bg-[#3e140e] p-6 text-white">
              <div className="flex items-center gap-2 font-mono-tech text-[#fbbf24]">
                <ShieldCheck className="h-4 w-4" />
                <span className="text-[11px] font-semibold tracking-wider uppercase">
                  CBSE Appendix-IX
                </span>
              </div>
              <h3 className="font-display mt-2 text-lg font-bold">
                Mandatory Public Disclosure
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#eedcc6]">
                Access verified CBSE extension records, NOC, Building &amp; Fire
                Safety certificates, Fee Structure, Staff Lists, and SARAS 5.0
                filings.
              </p>
              <Link
                to="/downloads#disclosure"
                className="mt-4 inline-flex items-center gap-2 bg-[#faf2e8] px-4 py-2 text-xs font-bold text-[#7c2d12] transition hover:bg-[#fbbf24] hover:text-[#3e140e]"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Open Disclosure Vault</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
