import { Link } from "react-router-dom";
import {
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  PlayCircle,
} from "lucide-react";
import InstagramIcon from "../common/InstagramIcon";
import { SCHOOL_INFO } from "../../data/schoolInfo";
import SafeImage from "../common/SafeImage";

export default function Footer() {
  return (
    <footer className="border-t border-[#d8c0a2]/35 bg-[#3e140e] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* School Identity */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#d8c0a2]/40 bg-[#faf2e8] p-0.5">
                <SafeImage
                  src={SCHOOL_INFO.logos.crest}
                  alt="GSVM Emblem"
                  fallbackText="GSVM"
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  {SCHOOL_INFO.name}
                </h3>
                <p className="font-mono-tech text-[11px] text-[#eedcc6]">
                  CBSE Affiliation No. {SCHOOL_INFO.affiliationNo} · Code{" "}
                  {SCHOOL_INFO.schoolCode}
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#eedcc6]">
              Senior Secondary School associated with Vidya Bharati Akhil
              Bharatiya Shiksha Sansthan—nurturing academic distinction,
              discipline, and Bharatiya Sanskar since {SCHOOL_INFO.foundedYear}.
            </p>

            <p className="font-devanagari text-xs font-medium text-[#fbbf24]">
              {SCHOOL_INFO.sanskarMotto}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={SCHOOL_INFO.externalLinks.instagramPage}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GSVM Official Instagram Page"
                className="inline-flex items-center gap-1.5 border border-[#fbbf24]/40 bg-[#d9530f] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#b43f09]"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#fbbf24]" />
                <span>Instagram</span>
              </a>
              <a
                href={SCHOOL_INFO.externalLinks.facebookPage}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GSVM Official Facebook Page"
                className="inline-flex items-center gap-1.5 border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <Globe className="h-3.5 w-3.5 text-[#fbbf24]" />
                <span>Facebook</span>
              </a>
              <a
                href={SCHOOL_INFO.externalLinks.youtubeInspection}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="School Infrastructure Inspection Video"
                className="inline-flex items-center gap-1.5 border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <PlayCircle className="h-3.5 w-3.5 text-[#fbbf24]" />
                <span>Campus Tour</span>
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 text-xs sm:grid-cols-3 lg:col-span-5">
            <div>
              <h4 className="font-mono-tech text-[11px] font-bold tracking-wider text-[#fbbf24] uppercase">
                Institution
              </h4>
              <ul className="mt-3 space-y-2.5 text-[#eedcc6]">
                <li>
                  <Link to="/about" className="hover:text-white">
                    About School
                  </Link>
                </li>
                <li>
                  <Link to="/about#vidya-bharati" className="hover:text-white">
                    Vidya Bharati Philosophy
                  </Link>
                </li>
                <li>
                  <Link to="/about#principal" className="hover:text-white">
                    Principal&apos;s Desk
                  </Link>
                </li>
                <li>
                  <Link to="/about#management" className="hover:text-white">
                    Managing Committee
                  </Link>
                </li>
                <li>
                  <Link to="/achievements" className="hover:text-white">
                    Achievements &amp; Toppers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono-tech text-[11px] font-bold tracking-wider text-[#fbbf24] uppercase">
                Academics &amp; Life
              </h4>
              <ul className="mt-3 space-y-2.5 text-[#eedcc6]">
                <li>
                  <Link to="/academics" className="hover:text-white">
                    Academics &amp; Subjects
                  </Link>
                </li>
                <li>
                  <Link to="/academics#facilities" className="hover:text-white">
                    Labs, Library &amp; Hostel
                  </Link>
                </li>
                <li>
                  <Link to="/academics#faculty" className="hover:text-white">
                    Faculty &amp; Staff
                  </Link>
                </li>
                <li>
                  <Link to="/activities" className="hover:text-white">
                    Activities &amp; Sports
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-white">
                    Photo Gallery
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-mono-tech text-[11px] font-bold tracking-wider text-[#fbbf24] uppercase">
                Parents &amp; Disclosure
              </h4>
              <ul className="mt-3 space-y-2.5 text-[#eedcc6]">
                <li>
                  <Link to="/notices" className="hover:text-white">
                    Notice Board
                  </Link>
                </li>
                <li>
                  <Link to="/admissions" className="hover:text-white">
                    Admissions 2026-27
                  </Link>
                </li>
                <li>
                  <Link to="/downloads" className="hover:text-white">
                    Official Downloads
                  </Link>
                </li>
                <li>
                  <Link to="/downloads#disclosure" className="hover:text-white">
                    Mandatory Disclosure
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Column */}
          <div className="space-y-3 text-xs lg:col-span-3">
            <h4 className="font-mono-tech text-[11px] font-bold tracking-wider text-[#fbbf24] uppercase">
              Reach Campus
            </h4>
            <div className="flex items-start gap-2.5 text-[#eedcc6]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#fbbf24]" />
              <p className="leading-relaxed">{SCHOOL_INFO.address}</p>
            </div>
            <div className="flex items-center gap-2.5 text-[#eedcc6]">
              <Phone className="h-4 w-4 shrink-0 text-[#fbbf24]" />
              <a href={`tel:${SCHOOL_INFO.phone}`} className="hover:text-white">
                {SCHOOL_INFO.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-[#eedcc6]">
              <Mail className="h-4 w-4 shrink-0 text-[#fbbf24]" />
              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                className="truncate hover:text-white"
              >
                {SCHOOL_INFO.email}
              </a>
            </div>

            <a
              href={SCHOOL_INFO.externalLinks.admissionPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1.5 bg-[#d9530f] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#b43f09]"
            >
              <span>Admission Portal</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#eedcc6]/80 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SCHOOL_INFO.fullName}, Raebareli.
          </p>
          <p className="font-mono-tech text-[11px]">
            Content sourced strictly from gopalsvm.org official records.
          </p>
        </div>
      </div>
    </footer>
  );
}
