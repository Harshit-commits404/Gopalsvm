import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import SafeImage from "../common/SafeImage";
import { SCHOOL_INFO } from "../../data/schoolInfo";

export default function PrincipalLetter() {
  return (
    <section className="border-b border-[#d8c0a2] bg-[#faf2e8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-center gap-8 border border-[#d8c0a2] bg-[#fdf8f1] p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
          {/* Portrait */}
          <div className="mx-auto w-full max-w-xs border border-[#d8c0a2] bg-[#eedcc6] p-2 lg:col-span-4">
            <div className="aspect-[4/4.6] w-full overflow-hidden">
              <SafeImage
                src={SCHOOL_INFO.principal.portrait}
                alt={SCHOOL_INFO.principal.name}
                fallbackText={SCHOOL_INFO.principal.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="mt-2 bg-[#3e140e] px-4 py-3 text-center text-white">
              <p className="font-display text-sm font-bold">
                {SCHOOL_INFO.principal.name}
              </p>
              <p className="font-mono-tech text-[11px] text-[#fbbf24]">
                {SCHOOL_INFO.principal.role} · {SCHOOL_INFO.principal.qualification}
              </p>
            </div>
          </div>

          {/* Editorial Pull-Quote Letter */}
          <div className="space-y-5 lg:col-span-8">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-[#d9530f] uppercase">
              <span className="h-px w-5 bg-[#d9530f]" />
              <span>From the Desk of the Principal</span>
            </div>

            <blockquote className="font-editorial border-l-2 border-[#7c2d12] pl-5 text-2xl leading-snug font-semibold text-[#231610] sm:text-[1.75rem]">
              “True education alters ritual memorization into living proficiency,
              sound thoughts, sterling faith, and uncompromising health.”
            </blockquote>

            <div className="space-y-3 text-sm leading-relaxed text-[#5c4638]">
              <p>{SCHOOL_INFO.principal.paragraphs[0]}</p>
              <p>{SCHOOL_INFO.principal.paragraphs[1]}</p>
            </div>

            <div className="pt-1">
              <Link
                to="/about#principal"
                className="inline-flex items-center gap-2 bg-[#7c2d12] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#d9530f]"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#fbbf24]" />
                <span>Read Complete Letter &amp; Management Roster</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
