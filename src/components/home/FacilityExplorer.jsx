import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SafeImage from "../common/SafeImage";
import SectionHeader from "../common/SectionHeader";
import { INFRASTRUCTURE_FACILITIES, TEACHING_STAFF_STRENGTH } from "../../data/academics";
import { DISCLOSURE_INFRASTRUCTURE } from "../../data/downloads";

export default function FacilityExplorer() {
  const [selectedId, setSelectedId] = useState(INFRASTRUCTURE_FACILITIES[0].id);
  const current =
    INFRASTRUCTURE_FACILITIES.find((f) => f.id === selectedId) ||
    INFRASTRUCTURE_FACILITIES[0];

  return (
    <section className="border-b border-[#d8c0a2] bg-[#f6ece0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeader
          eyebrow="Campus Spaces & Laboratories"
          title="Environments Designed for Disciplined Inquiry"
          subtitle={`Spanning ${DISCLOSURE_INFRASTRUCTURE[0].value} with ${DISCLOSURE_INFRASTRUCTURE[1].value}, ${DISCLOSURE_INFRASTRUCTURE[2].value}, and ${TEACHING_STAFF_STRENGTH.totalTeachers} CBSE educators.`}
          action={
            <Link
              to="/academics#facilities"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7c2d12] hover:text-[#d9530f] hover:underline"
            >
              <span>All Academic Facilities</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        {/* Split Interactive Facility Workspace */}
        <div className="mt-8 grid border border-[#d8c0a2] bg-[#eedcc6] lg:grid-cols-12">
          {/* Left Vertical Selector Rail */}
          <div
            role="tablist"
            aria-label="Campus facilities"
            className="divide-y divide-[#d8c0a2] border-b border-[#d8c0a2] bg-[#fdf8f1] lg:col-span-4 lg:border-r lg:border-b-0"
          >
            {INFRASTRUCTURE_FACILITIES.map((fac, idx) => {
              const active = fac.id === current.id;
              return (
                <button
                  key={fac.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(fac.id)}
                  className={`flex w-full cursor-pointer items-start gap-3.5 px-5 py-4 text-left transition ${
                    active
                      ? "border-l-4 border-l-[#7c2d12] bg-[#eedcc6]"
                      : "border-l-4 border-l-transparent hover:bg-[#faf2e8]"
                  }`}
                >
                  <span className="font-mono-tech pt-0.5 text-sm font-bold text-[#d9530f]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono-tech text-[10px] font-semibold tracking-wider text-[#7c2d12] uppercase">
                      {fac.spec}
                    </p>
                    <h3 className="font-display mt-0.5 text-sm font-bold text-[#231610]">
                      {fac.name}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Selected Facility Detail Showcase */}
          <div className="grid gap-6 p-6 sm:p-8 lg:col-span-8 lg:grid-cols-12">
            <div className="overflow-hidden border border-[#d8c0a2] bg-[#fdf8f1] lg:col-span-7">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <SafeImage
                  src={current.image}
                  alt={current.name}
                  className="h-full w-full object-cover"
                />
              </div>
              {current.secondaryImages && (
                <div className="grid grid-cols-2 divide-x divide-[#d8c0a2] border-t border-[#d8c0a2] bg-[#faf2e8]">
                  {current.secondaryImages.map((sub) => (
                    <div key={sub.label} className="flex items-center gap-2.5 p-2.5">
                      <SafeImage
                        src={sub.url}
                        alt={sub.label}
                        className="h-10 w-14 shrink-0 border border-[#d8c0a2] object-cover"
                      />
                      <span className="text-[11px] font-bold text-[#231610]">
                        {sub.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between space-y-4 lg:col-span-5">
              <div className="space-y-3">
                <span className="inline-block border border-[#d8c0a2] bg-[#fdf8f1] px-2.5 py-0.5 font-mono-tech text-[10.5px] font-bold text-[#7c2d12] uppercase">
                  {current.spec}
                </span>
                <h3 className="font-display text-xl font-bold text-[#231610]">
                  {current.name}
                </h3>
                <p className="text-sm leading-relaxed text-[#5c4638]">
                  {current.summary}
                </p>
              </div>

              <div className="border-t border-[#d8c0a2] pt-4">
                <Link
                  to="/academics#faculty"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#d9530f] hover:underline"
                >
                  <span>Meet our {TEACHING_STAFF_STRENGTH.totalTeachers} Educators</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
