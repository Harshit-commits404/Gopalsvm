import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SafeImage from "../common/SafeImage";
import SectionHeader from "../common/SectionHeader";
import { SCHOOL_INFO } from "../../data/schoolInfo";

export default function MagazineGalleryMosaic() {
  const photos = SCHOOL_INFO.mosaicPhotos;

  return (
    <section className="border-b border-[#d8c0a2] bg-[#f6ece0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeader
          eyebrow="Magazine Chronicle"
          title="Rituals, Athletics & Student Governance in Frames"
          subtitle="Five authentic moments from Vidya Bharati ceremonies and student leadership—each preserved directly in our visual archive."
          action={
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7c2d12] hover:text-[#d9530f] hover:underline"
            >
              <span>Open Full 22-Album Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        {/* Asymmetric 12-Col Editorial Bento Composition */}
        <div className="mt-8 grid gap-4 md:grid-cols-12 md:grid-rows-2">
          {photos[0] && (
            <Link
              to={`/gallery?category=${encodeURIComponent(photos[0].category)}`}
              className="group relative min-h-[280px] overflow-hidden rounded-2xl border border-[#d8c0a2]/70 md:col-span-5 md:row-span-2"
            >
              <SafeImage
                src={photos[0].src}
                alt={photos[0].title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-[#3e140e]/90 px-5 py-3.5 text-white">
                <p className="font-mono-tech text-[10.5px] font-semibold tracking-wider text-[#fbbf24] uppercase">
                  {photos[0].category}
                </p>
                <h3 className="font-display mt-0.5 text-base font-bold">
                  {photos[0].title}
                </h3>
              </div>
            </Link>
          )}

          {photos[1] && (
            <Link
              to={`/gallery?category=${encodeURIComponent(photos[1].category)}`}
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#d8c0a2]/70 md:col-span-4 md:aspect-auto md:min-h-[210px]"
            >
              <SafeImage
                src={photos[1].src}
                alt={photos[1].title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-[#3e140e]/90 px-4 py-3 text-white">
                <p className="font-mono-tech text-[10px] font-semibold tracking-wider text-[#fbbf24] uppercase">
                  {photos[1].category}
                </p>
                <h3 className="font-display text-sm font-bold">
                  {photos[1].title}
                </h3>
              </div>
            </Link>
          )}

          {photos[2] && (
            <Link
              to={`/gallery?category=${encodeURIComponent(photos[2].category)}`}
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#d8c0a2]/70 md:col-span-3 md:aspect-auto md:min-h-[210px]"
            >
              <SafeImage
                src={photos[2].src}
                alt={photos[2].title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-[#3e140e]/90 px-4 py-3 text-white">
                <p className="font-mono-tech text-[10px] font-semibold tracking-wider text-[#fbbf24] uppercase">
                  {photos[2].category}
                </p>
                <h3 className="font-display text-sm font-bold">
                  {photos[2].title}
                </h3>
              </div>
            </Link>
          )}

          {photos[3] && (
            <Link
              to={`/gallery?category=${encodeURIComponent(photos[3].category)}`}
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#d8c0a2]/70 md:col-span-3 md:aspect-auto md:min-h-[210px]"
            >
              <SafeImage
                src={photos[3].src}
                alt={photos[3].title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-[#3e140e]/90 px-4 py-3 text-white">
                <p className="font-mono-tech text-[10px] font-semibold tracking-wider text-[#fbbf24] uppercase">
                  {photos[3].category}
                </p>
                <h3 className="font-display text-sm font-bold">
                  {photos[3].title}
                </h3>
              </div>
            </Link>
          )}

          {photos[4] && (
            <Link
              to={`/gallery?category=${encodeURIComponent(photos[4].category)}`}
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#d8c0a2]/70 md:col-span-4 md:aspect-auto md:min-h-[210px]"
            >
              <SafeImage
                src={photos[4].src}
                alt={photos[4].title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-[#3e140e]/90 px-4 py-3 text-white">
                <p className="font-mono-tech text-[10px] font-semibold tracking-wider text-[#fbbf24] uppercase">
                  {photos[4].category}
                </p>
                <h3 className="font-display text-sm font-bold">
                  {photos[4].title}
                </h3>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
