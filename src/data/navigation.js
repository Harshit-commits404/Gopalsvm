export const PRIMARY_NAV = [
  { label: "Home", to: "/" },
  {
    label: "About",
    to: "/about",
    children: [
      { label: "About School & History", to: "/about" },
      { label: "Vidya Bharati Philosophy", to: "/about#vidya-bharati" },
      { label: "Principal's Message", to: "/about#principal" },
      { label: "Managing Committee", to: "/about#management" },
    ],
  },
  {
    label: "Academics",
    to: "/academics",
    children: [
      { label: "Curriculum & Pedagogy", to: "/academics" },
      { label: "Labs, Library & Campus", to: "/academics#facilities" },
      { label: "Faculty & Staff", to: "/academics#faculty" },
    ],
  },
  { label: "Achievements", to: "/achievements" },
  {
    label: "Campus Life",
    to: "/activities",
    children: [
      { label: "Activities & Celebrations", to: "/activities" },
      { label: "Photo Gallery", to: "/gallery" },
    ],
  },
  { label: "Notices", to: "/notices" },
  { label: "Admissions", to: "/admissions" },
  { label: "Downloads", to: "/downloads" },
  { label: "Contact", to: "/contact" },
];

export const QUICK_ACCESS_LINKS = [
  { label: "Photo Gallery", to: "/gallery", desc: "22 official event albums" },
  { label: "Admissions 2026-27", to: "/admissions", desc: "Nursery to IX & XI portal" },
  { label: "Mandatory Disclosure", to: "/downloads#disclosure", desc: "CBSE Appendix-IX & SARAS 5.0" },
  { label: "Bus Route & Timing", to: "/downloads#transport", desc: "Official vehicle route PDF" },
  { label: "Academic Downloads", to: "/downloads", desc: "Booklists, Calendar & TC Format" },
];
