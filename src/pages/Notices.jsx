import { useMemo, useState } from "react";
import { Calendar, Download, ExternalLink, FileText, Search } from "lucide-react";
import PageHero from "../components/common/PageHero";
import { NOTICES_LIST, NOTICE_CATEGORIES } from "../data/notices";

export default function Notices() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NOTICES_LIST.filter((n) => {
      if (category !== "All" && n.category !== category) return false;
      if (
        q &&
        !n.title.toLowerCase().includes(q) &&
        !n.summary.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [category, query]);

  return (
    <div>
      <PageHero
        eyebrow="School Bulletin"
        title="Notice Board & Official Announcements"
        description="Verified circulars, admission notifications, PRT recruitment notices, 2026 class booklists, academic calendar, and bus route schedules."
        breadcrumb="Notice Board"
      />

      <section className="bg-[#f6ece0]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] p-4 sm:flex-row sm:items-center sm:p-5">
            <div className="flex flex-wrap gap-2">
              {NOTICE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    category === cat
                      ? "bg-[#7c2d12] text-white"
                      : "border border-[#d8c0a2] bg-[#eedcc6] text-[#231610] hover:border-[#682d36]/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5c4638]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter notices..."
                aria-label="Filter notices"
                className="h-9 w-full rounded-lg border border-[#d8c0a2] bg-[#eedcc6] pr-3 pl-9 text-xs text-[#231610]"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] p-12 text-center">
              <FileText className="mx-auto h-7 w-7 text-[#5c4638]" />
              <p className="mt-2 text-sm font-semibold text-[#231610]">
                No notices match your current filter
              </p>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {filtered.map((notice) => (
                <article
                  key={notice.id}
                  className={`flex flex-col justify-between gap-4 rounded-2xl border bg-[#fdf8f1] p-5 sm:flex-row sm:items-center sm:p-6 ${
                    notice.highlighted
                      ? "border-[#b86f50]"
                      : "border-[#d8c0a2]"
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#eedcc6] px-2.5 py-0.5 text-[11px] font-semibold text-[#d9530f]">
                        {notice.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5c4638]">
                        <Calendar className="h-3.5 w-3.5" />
                        {notice.date}
                      </span>
                    </div>
                    <h2 className="font-heading text-base font-semibold text-[#231610] sm:text-lg">
                      {notice.title}
                    </h2>
                    <p className="max-w-3xl text-xs leading-relaxed text-[#5c4638] sm:text-sm">
                      {notice.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    {notice.documentUrl && (
                      <a
                        href={notice.documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#7c2d12] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#3e140e]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>{notice.documentLabel || "Download PDF"}</span>
                      </a>
                    )}
                    {notice.externalUrl && (
                      <a
                        href={notice.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-[#d8c0a2] bg-[#eedcc6] px-4 py-2 text-xs font-semibold text-[#7c2d12] transition hover:bg-[#3e140e] hover:text-white"
                      >
                        <span>{notice.externalLabel || "Open Portal"}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
