import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Images } from "lucide-react";
import PageHero from "../components/common/PageHero";
import SafeImage from "../components/common/SafeImage";
import SectionHeader from "../components/common/SectionHeader";
import { ACTIVITIES_SHOWCASE } from "../data/activities";

const CATEGORIES = [
  "All",
  "Cultural & Sanskar",
  "Sports & NCC",
  "Academics & Events",
  "National & Social",
];

export default function Activities() {
  const [category, setCategory] = useState("All");

  const items = ACTIVITIES_SHOWCASE.filter(
    (a) => category === "All" || a.category === category
  );

  return (
    <div>
      <PageHero
        eyebrow="Campus Life"
        title="Cultural, Sports & Co-Curricular Activities"
        description="From Matri-Pitra Poojan and Basant Panchami to GHOSH wing formations, NCC drills, Chatra Sansad, Science Fairs, and Vidya Bharati Kshetriya sports meets."
        breadcrumb="Activities & Events"
      />

      <section className="bg-[#f6ece0]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="Holistic Student Life"
              title="Institutional Celebrations & Student Forums"
            />

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    category === c
                      ? "bg-[#7c2d12] text-white"
                      : "border border-[#d8c0a2] bg-[#fdf8f1] text-[#5c4638] hover:text-[#231610]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#eedcc6]">
                  <SafeImage
                    src={item.cover}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white">
                    <Images className="h-3 w-3 text-[#fbbf24]" />
                    {item.photoCount} photos
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="text-[11px] font-semibold tracking-wider text-[#d9530f] uppercase">
                      {item.category}
                    </span>
                    <h3 className="font-heading mt-1 text-lg font-semibold text-[#231610]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#5c4638]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-[#d8c0a2] pt-3">
                    <Link
                      to={`/gallery?category=${encodeURIComponent(item.category)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7c2d12] hover:underline"
                    >
                      <span>View {item.category} Photos</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
