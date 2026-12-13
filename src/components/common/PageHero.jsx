import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  variant = "forest",
}) {
  const bg = variant === "burgundy" ? "bg-[#682d36]" : "bg-[#3e140e]";

  return (
    <section className={`${bg} border-b border-[#d8c0a2]/40 text-white`}>
      <div className="mx-auto max-w-7xl border-x border-white/10 px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex items-center gap-1.5 font-mono-tech text-[11px] text-white/75"
        >
          <Link to="/" className="transition hover:text-white">
            HOME
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#fbbf24]" />
          <span className="font-semibold text-[#faf2e8] uppercase">
            {breadcrumb || title}
          </span>
        </nav>

        {eyebrow && (
          <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-[0.16em] text-[#fbbf24] uppercase">
            <span className="h-px w-5 bg-[#fbbf24]" />
            <span>{eyebrow}</span>
          </div>
        )}
        <h1 className="font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[2.25rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#eedcc6] sm:text-base">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
