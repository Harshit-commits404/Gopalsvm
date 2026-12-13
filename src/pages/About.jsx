import { Phone } from "lucide-react";
import PageHero from "../components/common/PageHero";
import SafeImage from "../components/common/SafeImage";
import SectionHeader from "../components/common/SectionHeader";
import { SCHOOL_INFO } from "../data/schoolInfo";

export default function About() {
  return (
    <div>
      <PageHero
        eyebrow="About The Institution"
        title="Gopal Saraswati Vidya Mandir"
        description="Established in 1985 in Sadar, Raebareli and dedicated to Vidya Bharati — uniting character building, Bharatiya cultural roots, and CBSE Senior Secondary education."
        breadcrumb="About Us"
      />

      {/* History & Mission */}
      <section className="border-b border-[#d8c0a2] bg-[#faf2e8]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <SectionHeader
                eyebrow="Institutional Heritage"
                title="From 1985 Foundation to U.P. & CBSE Merit Recognition"
              />
              <p className="text-sm leading-relaxed text-[#5c4638] sm:text-base">
                {SCHOOL_INFO.introduction}
              </p>

              <div className="grid gap-4 pt-2 sm:grid-cols-3">
                <div className="rounded-xl border border-[#d8c0a2] bg-[#eedcc6] p-4">
                  <p className="font-heading text-xl font-bold text-[#7c2d12]">
                    1985
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#5c4638]">
                    Begun at Kripalani Saraswati Shishu Mandir
                  </p>
                </div>
                <div className="rounded-xl border border-[#d8c0a2] bg-[#eedcc6] p-4">
                  <p className="font-heading text-xl font-bold text-[#7c2d12]">
                    1990
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#5c4638]">
                    Dedicated new campus on Saraswati Nagar
                  </p>
                </div>
                <div className="rounded-xl border border-[#d8c0a2] bg-[#eedcc6] p-4">
                  <p className="font-heading text-xl font-bold text-[#7c2d12]">
                    1997 / 1999
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#5c4638]">
                    First Class X (U.P. Merit) &amp; Class XII batches
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#d8c0a2] bg-[#eedcc6]">
                <div className="aspect-[5/4] overflow-hidden">
                  <SafeImage
                    src={SCHOOL_INFO.campusPhoto}
                    alt="GSVM Campus Building, Raebareli"
                    eager
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="border-t border-[#d8c0a2] bg-[#fdf8f1] p-5">
                  <p className="font-devanagari text-sm font-semibold text-[#7c2d12]">
                    {SCHOOL_INFO.sanskarMotto}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#5c4638]">
                    {SCHOOL_INFO.mission}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vidya Bharati Philosophy */}
      <section
        id="vidya-bharati"
        className="scroll-mt-28 border-b border-[#d8c0a2] bg-[#f6ece0]"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <SectionHeader
                eyebrow="Our Parent Organization"
                title="Vidya Bharati Akhil Bharatiya Shiksha Sansthan"
              />
              <p className="text-sm leading-relaxed text-[#5c4638]">
                {SCHOOL_INFO.vidyaBharati.intro}
              </p>
              <div className="overflow-hidden rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] p-4">
                <div className="flex items-center gap-4">
                  <SafeImage
                    src={SCHOOL_INFO.logos.vidyaBharatiPic}
                    alt="Vidya Bharati Institution"
                    className="h-24 w-28 shrink-0 rounded-lg object-cover"
                  />
                  <div className="space-y-1 text-xs text-[#5c4638]">
                    <p className="font-heading text-sm font-semibold text-[#231610]">
                      Registered Office &amp; Roots
                    </p>
                    <p>
                      First Saraswati Shishu Mandir founded in Gorakhpur (1952);
                      all-India body formed in 1977 (Regd. Office Lucknow,
                      functional headquarters New Delhi).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] p-6">
                <p className="text-xs font-semibold tracking-wider text-[#d9530f] uppercase">
                  Teaching Approach
                </p>
                <h3 className="font-heading mt-1 text-lg font-semibold text-[#231610]">
                  Saraswati Panchapadiya Shiksha Vidhi
                </h3>
                <ul className="mt-4 space-y-3">
                  {SCHOOL_INFO.vidyaBharati.panchapadiya.map((item) => (
                    <li
                      key={item.step}
                      className="border-b border-[#d8c0a2] pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <p className="text-sm font-semibold text-[#7c2d12]">
                        {item.step}
                      </p>
                      <p className="text-xs text-[#5c4638]">{item.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] p-6">
                <p className="text-xs font-semibold tracking-wider text-[#7c2d12] uppercase">
                  Upanishadic Development Model
                </p>
                <h3 className="font-heading mt-1 text-lg font-semibold text-[#231610]">
                  Panchakosha Development
                </h3>
                <ul className="mt-4 space-y-3">
                  {SCHOOL_INFO.vidyaBharati.panchakosha.map((k) => (
                    <li
                      key={k.name}
                      className="border-b border-[#d8c0a2] pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <p className="text-sm font-semibold text-[#7c2d12]">
                        {k.name}
                      </p>
                      <p className="text-xs text-[#5c4638]">{k.meaning}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section
        id="principal"
        className="scroll-mt-28 border-b border-[#d8c0a2] bg-[#faf2e8]"
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="mx-auto w-full max-w-xs overflow-hidden rounded-2xl border border-[#d8c0a2] bg-[#eedcc6] lg:col-span-4">
              <div className="aspect-[4/4.6] overflow-hidden">
                <SafeImage
                  src={SCHOOL_INFO.principal.portrait}
                  alt={SCHOOL_INFO.principal.name}
                  fallbackText={SCHOOL_INFO.principal.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="bg-[#7c2d12] p-4 text-center text-white">
                <p className="font-heading text-base font-semibold">
                  {SCHOOL_INFO.principal.name}
                </p>
                <p className="text-xs text-[#fbbf24]">
                  {SCHOOL_INFO.principal.role} · {SCHOOL_INFO.principal.qualification}
                </p>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-8">
              <SectionHeader
                eyebrow="Leadership Message"
                title="From the Desk of the Principal"
              />
              {SCHOOL_INFO.principal.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-sm leading-relaxed text-[#5c4638] sm:text-base"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Management Committee */}
      <section id="management" className="scroll-mt-28 bg-[#f6ece0]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeader
            eyebrow="Governance"
            title="The Managing Committee"
            subtitle={SCHOOL_INFO.managementIntro}
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SCHOOL_INFO.managementCommittee.map((member) => (
              <div
                key={`${member.name}-${member.role}`}
                className="flex items-center gap-3.5 rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] p-3.5 shadow-2xs transition hover:border-[#682d36]/35"
              >
                <div className="h-16 w-14 shrink-0 overflow-hidden rounded-xl border border-[#d8c0a2] bg-[#eedcc6]">
                  <SafeImage
                    src={member.image}
                    alt={member.name}
                    fallbackText={member.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading truncate text-sm font-semibold text-[#231610]">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#7c2d12] uppercase">
                    {member.role}
                  </p>
                  {member.phone && (
                    <a
                      href={`tel:${member.phone}`}
                      className="mt-1 inline-flex items-center gap-1 text-xs text-[#5c4638] hover:text-[#d9530f]"
                    >
                      <Phone className="h-3 w-3" />
                      <span>{member.phone}</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
