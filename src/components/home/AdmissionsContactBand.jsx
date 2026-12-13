import { Link } from "react-router-dom";
import {
  ArrowRight,
  ExternalLink,
  GraduationCap,
  MapPin,
  Phone,
} from "lucide-react";
import InstagramIcon from "../common/InstagramIcon";
import { SCHOOL_INFO } from "../../data/schoolInfo";

export default function AdmissionsContactBand() {
  return (
    <section className="bg-[#faf2e8]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Deep Kumkum Admissions Callout */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#3e140e] p-8 text-white shadow-xl sm:p-10 lg:col-span-7">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 border border-[#fbbf24]/50 px-3 py-1 font-mono-tech text-[11px] font-semibold tracking-wider text-[#fbbf24] uppercase">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Academic Session 2026-27</span>
              </div>
              <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
                Admissions Open for Nursery to 9th &amp; 11th
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-[#eedcc6]">
                Registration for session 2026-27 is active through the school&apos;s
                official online admission portal. Review the official fee
                structure or reach our campus office for guidance.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={SCHOOL_INFO.externalLinks.admissionPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#d9530f] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#b43f09]"
              >
                <span>Open Admission Portal</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <span>Admissions &amp; Fees</span>
              </Link>
            </div>
          </div>

          {/* Campus Visit Desk */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#d8c0a2]/80 bg-[#fdf8f1] p-7 shadow-sm sm:p-9 lg:col-span-5">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold tracking-[0.14em] text-[#d9530f] uppercase">
                <span className="h-px w-5 bg-[#d9530f]" />
                <span>Visit Raebareli Campus</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#231610]">
                {SCHOOL_INFO.name}
              </h3>
              <div className="space-y-3 text-sm text-[#5c4638]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#7c2d12]" />
                  <span>{SCHOOL_INFO.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#7c2d12]" />
                  <a
                    href={`tel:${SCHOOL_INFO.phone}`}
                    className="font-bold text-[#231610] hover:text-[#d9530f]"
                  >
                    {SCHOOL_INFO.phone}
                  </a>
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d8c0a2] bg-[#eedcc6] px-4 py-2.5 text-xs font-bold text-[#7c2d12] transition hover:border-[#7c2d12] hover:bg-[#7c2d12] hover:text-white"
              >
                <span>Verified Map &amp; Contact</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SCHOOL_INFO.externalLinks.instagramPage}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow GSVM on Instagram"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d9530f] bg-[#d9530f] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#b43f09]"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>Follow on Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
