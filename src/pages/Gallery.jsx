import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Expand, Images } from "lucide-react";
import PageHero from "../components/common/PageHero";
import SafeImage from "../components/common/SafeImage";
import Lightbox from "../components/common/Lightbox";
import {
  GALLERY_ALBUMS,
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
} from "../data/gallery";

export default function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const [category, setCategory] = useState(
    GALLERY_CATEGORIES.includes(initialCategory) ? initialCategory : "All"
  );
  const [selectedAlbum, setSelectedAlbum] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get("category");
    if (paramCat && GALLERY_CATEGORIES.includes(paramCat)) {
      setCategory(paramCat);
      setSelectedAlbum("All");
    }
  }, [searchParams]);

  const albumsInCat = useMemo(
    () =>
      GALLERY_ALBUMS.filter(
        (alb) => category === "All" || alb.category === category
      ),
    [category]
  );

  const visiblePhotos = useMemo(() => {
    return GALLERY_PHOTOS.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (selectedAlbum !== "All" && p.album !== selectedAlbum) return false;
      return true;
    });
  }, [category, selectedAlbum]);

  return (
    <div>
      <PageHero
        eyebrow="Authentic Visual Archive"
        title="GSVM Photo Gallery"
        description="Moments from cultural ceremonies, sports tournaments, science exhibitions, NCC parades, and board felicitation events."
        breadcrumb="Photo Gallery"
      />

      <section className="bg-[#f6ece0]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          {/* Category Filter Row */}
          <div className="flex flex-col gap-4 rounded-2xl border border-[#d8c0a2] bg-[#fdf8f1] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {GALLERY_CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setCategory(cat);
                        setSelectedAlbum("All");
                        setSearchParams(cat === "All" ? {} : { category: cat });
                      }}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "bg-[#7c2d12] text-white"
                          : "border border-[#d8c0a2] bg-[#eedcc6] text-[#231610] hover:border-[#682d36]/40"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5c4638]">
                <Images className="h-3.5 w-3.5 text-[#7c2d12]" />
                Showing {visiblePhotos.length} photos
              </span>
            </div>

            {/* Album Selector Pills */}
            <div className="flex flex-wrap items-center gap-1.5 border-t border-[#d8c0a2] pt-3">
              <span className="mr-1 text-[11px] font-semibold text-[#5c4638] uppercase">
                Album:
              </span>
              <button
                type="button"
                onClick={() => setSelectedAlbum("All")}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  selectedAlbum === "All"
                    ? "bg-[#3e140e] text-white"
                    : "bg-[#eedcc6] text-[#5c4638] hover:text-[#231610]"
                }`}
              >
                All Albums
              </button>
              {albumsInCat.map((alb) => (
                <button
                  key={alb.title}
                  type="button"
                  onClick={() => setSelectedAlbum(alb.title)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition ${
                    selectedAlbum === alb.title
                      ? "bg-[#3e140e] text-white"
                      : "bg-[#eedcc6] text-[#5c4638] hover:text-[#231610]"
                  }`}
                >
                  {alb.title}
                </button>
              ))}
            </div>
          </div>

          {/* Photo Grid */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {visiblePhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border border-[#d8c0a2] bg-[#fdf8f1] text-left focus:outline-none"
              >
                <SafeImage
                  src={photo.url}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3 text-white opacity-95 transition">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold">{photo.album}</p>
                    <p className="text-[10px] text-white/75">{photo.category}</p>
                  </div>
                  <Expand className="h-3.5 w-3.5 shrink-0 text-[#fbbf24]" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        items={visiblePhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
          )
        }
        onNext={() =>
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % visiblePhotos.length
          )
        }
      />
    </div>
  );
}
