import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SafeImage from "../common/SafeImage";
import SectionHeader from "../common/SectionHeader";
import { SCHOOL_INFO } from "../../data/schoolInfo";

export default function VidyaBharatiSpread() {
  return (
    <section className="border-b border-[#d8c0a2] bg-[#f6ece0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Asymmetric Framed Photograph (distinct from Hero Slides) */}
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden border border-[#d8c0a2] bg-[#eedcc6] p-2">
              <div className="aspect-[727/360] w-full overflow-hidden">
                <SafeImage
                  src={SCHOOL_INFO.campusAssemblyPhoto}
                  alt="Students performing on stage at Gopal Saraswati Vidya Mandir Raebareli"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-4 border-l-4 border-[#7c2d12] bg-[#fdf8f1] p-5 lg:relative lg:-mt-10 lg:mr-6 lg:ml-6 lg:border lg:border-l-4 lg:border-[#d8c0a2] lg:border-l-[#7c2d12]">
              <p className="font-devanagari text-sm font-bold text-[#7c2d12]">
                {SCHOOL_INFO.sanskarMotto}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5c4638]">
                {SCHOOL_INFO.mission}
              </p>
            </div>
          </div>

          {/* Right Editorial Narrative & Vidya Bharati Panchapadiya */}
          <div className="space-y-6 lg:col-span-6">
            <SectionHeader
              eyebrow="Institutional Philosophy"
              title="Bharatiya Education System & Vidya Bharati Roots"
            />
            <p className="text-sm leading-relaxed text-[#5c4638]">
              {SCHOOL_INFO.introduction}
            </p>

            <div className="border-t border-[#d8c0a2] pt-5">
              <p className="font-mono-tech text-[11px] font-bold tracking-[0.14em] text-[#7c2d12] uppercase">
                Saraswati Panchapadiya Shiksha Vidhi
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                {SCHOOL_INFO.vidyaBharati.panchapadiya.map((step) => (
                  <div
                    key={step.step}
                    className="border border-[#d8c0a2] bg-[#fdf8f1] p-3"
                  >
                    <p className="font-display text-xs font-bold text-[#7c2d12]">
                      {step.step}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-[#5c4638]">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/about#vidya-bharati"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#d9530f] hover:underline"
            >
              <span>Explore Vidya Bharati Philosophy &amp; Panchakosha Model</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
