import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, ExternalLink, Menu, Phone, X } from "lucide-react";
import { PRIMARY_NAV } from "../../data/navigation";
import { SCHOOL_INFO } from "../../data/schoolInfo";
import SafeImage from "../common/SafeImage";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? "border-b border-[#d8c0a2]/80 bg-[#faf2e8]/95 shadow-sm backdrop-blur-md"
          : "border-b border-white/10 bg-[#2c0e0a] text-white"
      }`}
    >
      {/* Ultra-Minimal Top Utility Line */}
      <div
        className={`border-b transition-colors ${
          scrolled
            ? "border-[#d8c0a2]/50 bg-[#3e140e] text-white"
            : "border-white/10 bg-[#220a07] text-[#eedcc6]"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1 text-[11px] sm:px-6 lg:px-8">
          <span className="truncate font-mono-tech tracking-wider">
            C.B.S.E. AFFILIATION {SCHOOL_INFO.affiliationNo} · CODE {SCHOOL_INFO.schoolCode}
          </span>
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={`tel:${SCHOOL_INFO.phone}`}
              className="hidden items-center gap-1.5 transition hover:text-[#fbbf24] sm:inline-flex"
            >
              <Phone className="h-3 w-3 text-[#fbbf24]" />
              <span>{SCHOOL_INFO.phone}</span>
            </a>
            <a
              href={SCHOOL_INFO.externalLinks.admissionPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[#fbbf24] hover:underline"
            >
              <span>Admission Portal</span>
              <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Clean Single-Row Flagship Header */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex min-w-0 flex-1 items-center gap-3 lg:flex-initial lg:shrink-0"
        >
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#fbbf24]/50 bg-[#faf2e8] p-0.5 sm:h-11 sm:w-11">
            <SafeImage
              src={SCHOOL_INFO.logos.crest}
              alt="Gopal Saraswati Vidya Mandir Emblem"
              fallbackText="GSVM"
              eager
              className="h-full w-full rounded-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <p
              className={`font-display truncate text-xs font-extrabold tracking-tight sm:text-[15px] ${
                scrolled ? "text-[#231610]" : "text-white"
              }`}
            >
              Gopal Saraswati Vidya Mandir
            </p>
            <p
              className={`truncate text-[11px] font-medium ${
                scrolled ? "text-[#5c4638]" : "text-[#eedcc6]/80"
              }`}
            >
              Senior Secondary · Raebareli
            </p>
          </div>
        </Link>

        {/* Streamlined Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 xl:gap-6 lg:flex"
        >
          {PRIMARY_NAV.filter(
            (item) => item.to !== "/notices" && item.to !== "/admissions"
          ).map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const isOpen = openDropdown === item.label;

            const linkColor = (isActive) => {
              if (scrolled) {
                return isActive
                  ? "text-[#d9530f]"
                  : "text-[#231610] hover:text-[#d9530f]";
              }
              return isActive
                ? "text-[#fbbf24]"
                : "text-[#faf2e8]/90 hover:text-white";
            };

            if (!hasChildren) {
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors ${linkColor(isActive)}`
                  }
                >
                  {item.label}
                </NavLink>
              );
            }

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="flex items-center">
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-1 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors ${linkColor(isActive)}`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                  <button
                    type="button"
                    aria-label={`Toggle ${item.label} menu`}
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`inline-flex cursor-pointer items-center p-1 transition ${
                      scrolled
                        ? "text-[#5c4638] hover:text-[#d9530f]"
                        : "text-[#eedcc6]/75 hover:text-white"
                    }`}
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {isOpen && (
                  <div className="absolute top-full left-0 z-50 w-56 pt-2">
                    <div className="overflow-hidden rounded-xl border border-[#d8c0a2] bg-[#fdf8f1] py-1.5 shadow-2xl">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          onClick={() => setOpenDropdown(null)}
                          className="block px-4 py-2 text-xs font-semibold text-[#231610] transition hover:bg-[#eedcc6] hover:text-[#7c2d12]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Pill Action Buttons */}
        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            to="/notices"
            className={`hidden rounded-full border px-4 py-2 text-xs font-bold whitespace-nowrap transition sm:inline-flex ${
              scrolled
                ? "border-[#d8c0a2] bg-[#fdf8f1] text-[#231610] hover:border-[#7c2d12]"
                : "border-white/25 bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            Notices
          </Link>

          <Link
            to="/admissions"
            className="hidden rounded-full bg-[#d9530f] px-5 py-2 text-xs font-bold whitespace-nowrap text-white shadow-sm transition hover:bg-[#b43f09] sm:inline-flex"
          >
            Admissions
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border lg:hidden ${
              scrolled
                ? "border-[#d8c0a2] bg-[#fdf8f1] text-[#231610]"
                : "border-white/25 bg-white/10 text-white"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[calc(100vh-110px)] overflow-y-auto border-t border-[#d8c0a2] bg-[#faf2e8] px-4 py-3 text-[#231610] lg:hidden">
          <nav aria-label="Mobile navigation" className="space-y-1.5">
            {PRIMARY_NAV.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const expanded = mobileExpanded === item.label;

              if (!hasChildren) {
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `block rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                        isActive
                          ? "bg-[#7c2d12] text-white"
                          : "bg-[#fdf8f1] text-[#231610]"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div key={item.label} className="rounded-xl bg-[#fdf8f1]">
                  <div className="flex items-center justify-between">
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `flex-1 px-3.5 py-2.5 text-sm font-semibold ${
                          isActive ? "text-[#7c2d12]" : "text-[#231610]"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                    <button
                      type="button"
                      aria-label={`Expand ${item.label}`}
                      onClick={() =>
                        setMobileExpanded(expanded ? null : item.label)
                      }
                      className="cursor-pointer p-2.5 text-[#5c4638]"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          expanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                  {expanded && (
                    <div className="space-y-1 border-t border-[#d8c0a2]/50 bg-[#eedcc6]/60 px-3 py-2">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          className="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#231610] hover:bg-[#faf2e8]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="grid grid-cols-2 gap-2 pt-2">
              <Link
                to="/notices"
                className="flex items-center justify-center rounded-full border border-[#d8c0a2] bg-[#fdf8f1] px-3 py-2.5 text-xs font-bold text-[#231610]"
              >
                Notices
              </Link>
              <Link
                to="/admissions"
                className="flex items-center justify-center rounded-full bg-[#d9530f] px-3 py-2.5 text-xs font-bold text-white"
              >
                Admissions 2026
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
