import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  Bell,
  BookOpen,
  FileText,
  Search,
  X,
} from "lucide-react";
import { NOTICES_LIST } from "../../data/notices";
import { OFFICIAL_DOCUMENTS } from "../../data/downloads";
import { CURRICULUM_LEVELS, INFRASTRUCTURE_FACILITIES } from "../../data/academics";

const PAGE_ENTRIES = [
  { title: "Home — Campus Overview", sub: "Hero highlights, notices, and stages", to: "/", kind: "Page" },
  { title: "About & Vidya Bharati Philosophy", sub: "Est. 1985 history, Principal's desk, management", to: "/about", kind: "Page" },
  { title: "Academics & Curriculum", sub: "Junior High, High School, Senior Secondary, Labs & Staff", to: "/academics", kind: "Page" },
  { title: "Achievements & 2026 Toppers", sub: "Class X & XII board merit, 3-year CBSE summary", to: "/achievements", kind: "Page" },
  { title: "Activities, GHOSH Wing, Sports & NCC", sub: "GHOSH formations, Vigyan Mela, cultural celebrations, Chatra Sansad", to: "/activities", kind: "Page" },
  { title: "Photo Gallery Archive", sub: "22 official school event albums", to: "/gallery", kind: "Page" },
  { title: "Notice Board & Circulars", sub: "Admissions, booklists, calendar & recruitment PDFs", to: "/notices", kind: "Page" },
  { title: "Admissions 2026-27 & Fee Rules", sub: "Online portal, process & required documents", to: "/admissions", kind: "Page" },
  { title: "Official Downloads & CBSE SARAS Disclosure", sub: "Statutory documents & certificates", to: "/downloads", kind: "Page" },
  { title: "Contact & Campus Location", sub: "Sadar, Raebareli · 9415117161 · Map", to: "/contact", kind: "Page" },
];

export default function CommandSearchModal({ open, onClose }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const allItems = useMemo(() => {
    const noticeItems = NOTICES_LIST.map((n) => ({
      title: n.title,
      sub: `${n.category} · ${n.date}`,
      to: "/notices",
      externalUrl: n.documentUrl || n.externalUrl,
      kind: "Notice",
    }));
    const docItems = OFFICIAL_DOCUMENTS.map((d) => ({
      title: d.title,
      sub: `${d.category} · ${d.section}`,
      to: "/downloads",
      externalUrl: d.url,
      kind: "CBSE PDF",
    }));
    const acadItems = [
      ...CURRICULUM_LEVELS.map((c) => ({
        title: `${c.level} (${c.classes})`,
        sub: (c.subjects || c.compulsory || []).join(", "),
        to: "/academics",
        kind: "Academics",
      })),
      ...INFRASTRUCTURE_FACILITIES.map((f) => ({
        title: f.name,
        sub: f.spec,
        to: "/academics#facilities",
        kind: "Facility",
      })),
    ];
    return [...PAGE_ENTRIES, ...noticeItems, ...docItems, ...acadItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.sub.toLowerCase().includes(q) ||
          item.kind.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [allItems, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search school notices, documents, and pages"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#3e140e]/65 px-4 pt-16 backdrop-blur-xs sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden border border-[#d8c0a2] bg-[#faf2e8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#d8c0a2] bg-[#fdf8f1] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-[#7c2d12]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notices, CBSE disclosure PDFs, subjects, facilities..."
            className="w-full bg-transparent text-sm text-[#231610] placeholder-[#5c4638] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center border border-[#d8c0a2] bg-[#eedcc6] text-[#231610] transition hover:bg-[#7c2d12] hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-[60vh] divide-y divide-[#d8c0a2] overflow-y-auto bg-[#faf2e8]">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#5c4638]">
              No matching record found for “{query}”. Try searching &ldquo;book list&rdquo;,
              &ldquo;fee&rdquo;, &ldquo;SARAS&rdquo;, or &ldquo;library&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <div
                key={`${item.kind}-${item.title}-${idx}`}
                className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-[#eedcc6]"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate(item.to);
                  }}
                  className="flex min-w-0 flex-1 cursor-pointer items-start gap-3 text-left"
                >
                  <span className="mt-0.5 inline-flex shrink-0 items-center border border-[#d8c0a2] bg-[#fdf8f1] px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#7c2d12] uppercase">
                    {item.kind === "Notice" && <Bell className="mr-1 h-2.5 w-2.5" />}
                    {item.kind === "CBSE PDF" && <FileText className="mr-1 h-2.5 w-2.5" />}
                    {item.kind === "Academics" && <BookOpen className="mr-1 h-2.5 w-2.5" />}
                    {item.kind}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#231610]">
                      {item.title}
                    </p>
                    <p className="truncate text-xs text-[#5c4638]">{item.sub}</p>
                  </div>
                </button>

                {item.externalUrl && (
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 border border-[#d8c0a2] bg-[#fdf8f1] px-2.5 py-1 text-[11px] font-semibold text-[#d9530f] transition hover:bg-[#7c2d12] hover:text-white"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#d8c0a2] bg-[#eedcc6] px-4 py-2 font-mono-tech text-[10px] text-[#5c4638]">
          <span>Verified School Directory · CBSE 2132191</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
