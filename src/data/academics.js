export const CURRICULUM_LEVELS = [
  {
    level: "Junior High School Level",
    classes: "Foundational to Class VIII",
    description:
      "Balanced core literacy, numeracy, Sanskrit heritage, moral education, and physical fitness guided by subject specialists at every stage.",
    subjects: [
      "Hindi",
      "English",
      "Mathematics",
      "Science",
      "Social Science",
      "Sanskrit",
      "Art",
      "Moral Education",
      "Physical Education",
    ],
  },
  {
    level: "High School Level",
    classes: "Classes IX & X (CBSE)",
    description:
      "Structured CBSE Secondary curriculum combining essential core disciplines with practical and vocational options.",
    compulsory: ["Hindi", "English", "Mathematics", "Science", "Social Science"],
    optional: ["Commerce", "Sanskrit", "Art", "Computer"],
  },
  {
    level: "Intermediate / Senior Secondary",
    classes: "Classes XI & XII (CBSE)",
    description:
      "Comprehensive Senior Secondary streams in Science, Mathematics, Biology, Commerce, and Computer Science backed by practical laboratories.",
    subjects: [
      "Hindi",
      "English",
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology",
      "Commerce",
      "Computer Science",
    ],
  },
];

export const PENTAGONAL_EDUCATION = [
  "Physical Education",
  "Vocational Education",
  "Psychological Education",
  "Moral Education",
  "Spiritual Education",
];

export const PENTASTICH_METHOD = [
  { step: "1. Lesson Plan & Teaching", desc: "Structured classroom delivery with clarity and rhythm" },
  { step: "2. Class Work", desc: "Guided problem-solving under teacher mentorship" },
  { step: "3. Home Assignment", desc: "Daily practice to consolidate classroom concepts" },
  { step: "4. Extra-Curriculum", desc: "Debates, exhibitions, student parliament, and sports" },
  { step: "5. Self Study & Lecture", desc: "Independent reflection (Swadhyay) and seminar dialogue" },
];

export const SALIENT_FEATURES = [
  "Affiliated to C.B.S.E., New Delhi (Affiliation No. 2132191, School Code 71162)",
  "Bilingual medium of instruction (English & Hindi)",
  "Smart classrooms utilizing LCD projectors, OHP, Internet, and Virtual Class tools",
  "Well-equipped Physics, Chemistry, Biology, and Computer Science laboratories",
  "Rich Library & Reading Room housing encyclopedias, literature, history, and science volumes",
  "Spacious playground supporting Cricket, Badminton, Hockey, Football, and Tennis",
  "Residential Hostel facility for boys within the campus (established in 2008 under Sri N. B. Singh)",
  "Student Parliament (Chatra Sansad) and Student Judiciary nurturing civic responsibility",
  "Celebration of National Festivals & Great Thinkers' Jayantis cultivating patriotism and Sanskar",
  "Educational excursions, teamwork seminars, social service, and scheduled medical health checkups",
];

export const INFRASTRUCTURE_FACILITIES = [
  {
    id: "science-labs",
    name: "Physics, Chemistry & Biology Laboratories",
    spec: "5 Laboratories · 800 sq. mtr. combined",
    image: "http://www.gopalsvm.org/wp-content/uploads/2015/05/physics1.jpg",
    secondaryImages: [
      {
        label: "Chemistry Lab",
        url: "http://www.gopalsvm.org/wp-content/uploads/2015/05/chemistrylab11.jpg",
      },
      {
        label: "Biology Lab",
        url: "http://www.gopalsvm.org/wp-content/uploads/2015/05/biolab21.jpg",
      },
    ],
    summary:
      "Separate, ventilated Physics, Chemistry, and Biology laboratories equipped for High School and Intermediate practical curricula (60-student batch capacity per lab), fitted with dual exits, fire safety gear, chemical apparatus, lab assistants, and whiteboards for practical demonstrations.",
  },
  {
    id: "computer-lab",
    name: "Modern Computer Laboratory",
    spec: "Internet-enabled · Smart Projector Ready",
    image: "http://www.gopalsvm.org/wp-content/uploads/2015/05/computer_lab1.jpg",
    summary:
      "Well-equipped Computer Laboratory with modern systems, internet connectivity, and projector-assisted computing instruction enabling practical digital literacy.",
  },
  {
    id: "library",
    name: "Library & Reading Room",
    spec: "500 sq. mtr. dedicated space",
    image: "http://www.gopalsvm.org/wp-content/uploads/2025/02/lib1.jpg",
    summary:
      "Stocked with encyclopedias, history, geography, science, computing, poetry, literature, and biographies of great thinkers, writers, and social reformers alongside a spacious quiet study room.",
  },
  {
    id: "playground",
    name: "Campus Sports Playground",
    spec: "Dedicated courts & open green ground",
    image: "http://www.gopalsvm.org/wp-content/uploads/2023/03/play-ground1.jpg",
    summary:
      "Expansive green grounds with dedicated courts for Cricket, Badminton, Hockey, Football, and Tennis, hosting inter-school and Vidya Bharati Kshetriya tournaments.",
  },
  {
    id: "hostel",
    name: "Residential Boys' Hostel",
    spec: "In-campus hostel · Established 2008",
    image: "http://www.gopalsvm.org/wp-content/uploads/2025/02/hostel.jpg",
    summary:
      "Founded in 2008 to meet guardian requests, providing a disciplined, supportive residential environment on campus that builds self-reliance, cooperation, and focus.",
  },
];

export const TEACHING_STAFF_STRENGTH = {
  principal: "Mr. Arvind Kumar Chauhan (M.A., B.Ed.)",
  vicePrincipal: "Mr. Anjani Kumar Bajpai (M.Sc., L.T.)",
  headmistress: "Mrs. Ranjana Sahu (B.Sc., M.Ed.)",
  totalTeachers: 72,
  pgt: 22,
  tgt: 30,
  prt: 20,
  sectionRatio: "1:1.5",
  specialEducator: "Mr. Anjani Kumar Bajpai (M.Sc., L.T.)",
  counsellor: "Mr. Suresh Bahadur Singh (M.A., B.Ed.)",
};
