export type SchoolId = "st-jacinta" | "king-david";

export type IconKey =
  | "book-open"
  | "building"
  | "calendar"
  | "compass"
  | "cross"
  | "graduation-cap"
  | "heart-handshake"
  | "landmark"
  | "map-pin"
  | "message-circle"
  | "shield-check"
  | "sparkles"
  | "star"
  | "trophy"
  | "users";

export type NavLink = {
  label: string;
  href: string;
};

export type Stat = {
  label: string;
  value: string;
  icon: IconKey;
};

export type Feature = {
  title: string;
  description: string;
  icon: IconKey;
};

export type Program = {
  title: string;
  summary: string;
  bullets: string[];
};

export type AcademicSection = {
  title: string;
  description: string;
  image: string;
  alt: string;
};

export type DirectorMessage = {
  heading: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
  role: string;
  signature: string;
};

export type Milestone = {
  year: string;
  title: string;
  description: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
  category: "Learning" | "School Life" | "Events" | "Facilities" | "Trips" | "Graduation";
  title?: string;
  isFeatured?: boolean;
  featuredOrder?: number;
  sortOrder?: number;
};

export type HighlightMetric = {
  label: string;
  value: string;
};

export type TransportFeature = {
  title: string;
  description: string;
};

export type TransportSupportingImage = {
  src: string;
  alt: string;
  label?: string;
};

export type TransportContent = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  availabilityNote: string;
  highlights: HighlightMetric[];
  contactNote: string;
  ctaLabel: string;
  ctaHref: string;
  features: TransportFeature[];
  secondaryImage?: string;
  secondaryImageAlt?: string;
  secondaryImageLabel?: string;
  supportingImages?: TransportSupportingImage[];
};

export type FeaturedVideoContent = {
  eyebrow: string;
  title: string;
  description: string;
  src: string;
  poster: string;
  label?: string;
  caption?: string;
  highlights: HighlightMetric[];
  ctaLabel?: string;
  ctaHref?: string;
};

export type HeroProfile = {
  name: string;
  role: string;
  note: string;
  image: string;
};

export type SchoolProfile = {
  id: SchoolId;
  name: string;
  shortName: string;
  initials: string;
  founded: string;
  location: string;
  director: string;
  motto: string;
  tagline: string;
  seoDescription: string;
  siteUrl: string;
  domains: string[];
  logo: string;
  heroImage: string;
  heroImageFit?: "cover" | "contain";
  heroImagePosition?: string;
  theme: {
    primary: string;
    secondary: string;
    accent: string;
    surface: string;
    tint: string;
    text: string;
    panel: string;
  };
  topBar: {
    announcement: string;
    items: string[];
    ctaLabel: string;
  };
  hero: {
    eyebrow: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    titleLines: string[];
    backgroundImages?: string[];
    profiles: HeroProfile[];
  };
  summary: string;
  history: string;
  mission: string;
  vision: string;
  leadershipNote: string;
  learnerFocus: string;
  curriculum: string[];
  academicSections: AcademicSection[];
  directorMessage: DirectorMessage;
  stats: Stat[];
  differentiators: Feature[];
  programs: Program[];
  values: Feature[];
  milestones: Milestone[];
  coCurricular: string[];
  gallery: GalleryItem[];
  transport: TransportContent;
  featuredVideo?: FeaturedVideoContent;
  admissions: {
    intro: string;
    steps: string[];
    requirements: string[];
    familyNote: string;
  };
  contact: {
    phone: string;
    officePhones?: string[];
    directorPhones?: string[];
    email: string;
    emailSecondary?: string[];
    whatsapp: string;
    address: string;
    mapLabel: string;
    mapQuery?: string;
  };
};

export const baseNavigationLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" }
];

export function getNavigationLinks(_schoolId: SchoolId): NavLink[] {
  return [
    ...baseNavigationLinks,
    { label: "Blog", href: "/blog" },
    { label: "Admin", href: "/admin" }
  ];
}

export const schools: Record<SchoolId, SchoolProfile> = {
  "st-jacinta": {
    id: "st-jacinta",
    name: "St. Jacinta Junior Christian School",
    shortName: "St. Jacinta",
    initials: "SJ",
    founded: "2007",
    location: "Mwiki, Kasarani Phase 3",
    director: "Agness Wairimu Kamithi",
    motto: "Growing in Faith, Learning with Purpose",
    tagline: "A nurturing Christian school building confident learners for the CBC journey.",
    seoDescription:
      "St. Jacinta Junior Christian School is a caring CBC school in Mwiki, Kasarani Phase 3, serving learners up to Grade 9 in a disciplined Christian environment.",
    siteUrl: "https://www.stjacintaschool.sc.ke",
    domains: ["stjacintaschool.sc.ke", "www.stjacintaschool.sc.ke", "localhost:3000"],
    logo: "/st-jacinta/logo.png",
    heroImage: "/st-jacinta/hero.jpg",
    heroImageFit: "cover",
    heroImagePosition: "center 24%",
    theme: {
      primary: "#154C79",
      secondary: "#C63A3A",
      accent: "#FFFFFF",
      surface: "#F5F7FA",
      tint: "#EAF2FA",
      text: "#0F172A",
      panel: "#FFFFFF"
    },
    topBar: {
      announcement: "Admissions are open. Families are welcome to visit and speak with the school team.",
      items: ["CBC to Grade 9", "Christian Values", "Mwiki, Kasarani Phase 3"],
      ctaLabel: "Book a Visit"
    },
    hero: {
      eyebrow: "Christian Learning. Strong Foundations. Confident Growth.",
      intro:
        "Designed for parents who want a warm, disciplined, and faith-guided school where children are nurtured academically and personally from their earliest learning years into junior school.",
      primaryCta: "Start Admission",
      secondaryCta: "Explore Academics",
      titleLines: ["St. Jacinta", "Junior Christian School"],
      backgroundImages: [
        "/st-jacinta/gallery-5.jpg",
        "/st-jacinta/gallery-3.jpg",
        "/st-jacinta/gallery-2.jpg"
      ],
      profiles: [
        {
          name: "Learner Growth",
          role: "CBC Journey",
          note: "A supportive pathway that helps children grow confidently through each level.",
          image: "/st-jacinta/gallery-1.jpg"
        },
        {
          name: "Values First",
          role: "Christian Culture",
          note: "Faith, discipline, kindness, and daily care shape the school experience.",
          image: "/st-jacinta/gallery-2.jpg"
        },
        {
          name: "Trusted Leadership",
          role: "Director-Led Vision",
          note: "A school culture built steadily under Director Agness Wairimu Kamithi.",
          image: "/st-jacinta/gallery-3.jpg"
        }
      ]
    },
    summary:
      "St. Jacinta Junior Christian School blends nurturing care, discipline, and strong academic guidance within a Christian environment built for lasting learner growth.",
    history:
      "Founded in 2007 and named after Jacinta Kamithi, the mother of the Director, St. Jacinta began with 3 learners and 1 teacher in Mwiki, Kasarani Phase 3. Over time it grew into a trusted school community serving over 300 learners. The school first operated under the 8-4-4 system and now serves learners up to Grade 9 under Kenya's CBC structure.",
    mission:
      "To nurture each learner in a caring Christian environment that supports academic progress, discipline, character, and confidence.",
    vision:
      "To be a trusted school community known for faith-guided growth, strong learning foundations, and responsible young leaders.",
    leadershipNote:
      "Under Director Agness Wairimu Kamithi, the school continues to focus on what families value most: steady leadership, caring teachers, disciplined culture, and meaningful progress for every child.",
    learnerFocus:
      "Faith-guided nurture, strong academic foundations, discipline, and a confident transition through the CBC years up to Grade 9.",
    curriculum: ["CBC", "Primary Learning Pathway", "Junior School up to Grade 9", "Christian-Based Guidance"],
    academicSections: [
      {
        title: "Foundation Years",
        description:
          "Our early learning and lower primary experience is designed to help children settle well, build confidence, and grow in literacy, numeracy, communication, and positive social habits within a caring Christian environment.",
        image: "/st-jacinta/hero.jpg",
        alt: "Foundational learning at St. Jacinta"
      },
      {
        title: "Primary School",
        description:
          "The primary pathway focuses on steady CBC progress, strong classroom routines, teacher guidance, and the kind of supportive structure that helps learners develop discipline, curiosity, and academic consistency.",
        image: "/st-jacinta/gallery-2.jpg",
        alt: "Primary learning at St. Jacinta"
      },
      {
        title: "Junior School",
        description:
          "Up to Grade 9, learners are prepared with deeper subject engagement, stronger responsibility, and close academic support so they can move through junior school with maturity, confidence, and readiness for the next level.",
        image: "/st-jacinta/gallery-4.jpg",
        alt: "Junior school learning at St. Jacinta"
      }
    ],
    directorMessage: {
      heading: "A warm welcome to our learning community",
      paragraphs: [
        "At St. Jacinta Junior Christian School, we believe that every child deserves a school environment where care, discipline, faith, and quality teaching work together. Our goal is to help learners grow steadily in confidence, character, and academic ability from their earliest years through junior school.",
        "We remain committed to walking closely with parents and guardians as partners in the learning journey. Through attentive teachers, structured support, and a Christian foundation, we continue to build a school culture where children are known well, guided well, and prepared well for the future."
      ],
      image: "/st-jacinta/gallery-3.jpg",
      imageAlt: "School leadership and learner community at St. Jacinta",
      role: "Director",
      signature: "Agness Wairimu Kamithi"
    },
    stats: [
      { label: "Founded", value: "2007", icon: "calendar" },
      { label: "Learners", value: "300+", icon: "users" },
      { label: "Location", value: "Mwiki Phase 3", icon: "map-pin" },
      { label: "Pathway", value: "CBC to Grade 9", icon: "graduation-cap" }
    ],
    differentiators: [
      {
        title: "Warm learner care",
        description: "Every section of the experience is built to reassure parents that children are seen, guided, and supported well.",
        icon: "heart-handshake"
      },
      {
        title: "Christian-centered culture",
        description: "The school's identity is grounded in values, discipline, prayerful guidance, and respectful daily routines.",
        icon: "cross"
      },
      {
        title: "Strong foundation years",
        description: "Literacy, numeracy, confidence, communication, and readiness are treated as essential building blocks.",
        icon: "book-open"
      },
      {
        title: "Steady school growth",
        description: "The journey from 3 learners and 1 teacher to a thriving community reflects years of trust, commitment, and steady growth.",
        icon: "sparkles"
      }
    ],
    programs: [
      {
        title: "Foundation Learning",
        summary:
          "Early learning support is shaped around confidence, participation, literacy, numeracy, and day-to-day guidance.",
        bullets: [
          "Age-appropriate learner support",
          "Warm classroom routines",
          "Strong early academic structure"
        ]
      },
      {
        title: "CBC Pathway",
        summary:
          "Teaching is aligned to CBC expectations while keeping the learning atmosphere calm, parent-friendly, and highly supportive.",
        bullets: [
          "Competency-based classroom practice",
          "Balanced academic and practical activities",
          "Progress-focused learner support"
        ]
      },
      {
        title: "Junior School Continuity",
        summary:
          "Families benefit from continuity through Grade 9, with a familiar school culture guiding learners through a key transition stage.",
        bullets: [
          "Up to Grade 9",
          "Smooth learner progression",
          "Stronger parent confidence in continuity"
        ]
      }
    ],
    values: [
      {
        title: "Faith",
        description: "Learners are guided through a school culture shaped by Christian values and everyday integrity.",
        icon: "cross"
      },
      {
        title: "Discipline",
        description: "Consistency, respect, and self-control are part of how learners are prepared for growth.",
        icon: "shield-check"
      },
      {
        title: "Growth",
        description: "The school is intentional about helping children progress steadily in confidence and capability.",
        icon: "sparkles"
      },
      {
        title: "Excellence",
        description: "Strong foundations matter because they shape stronger learning outcomes later.",
        icon: "trophy"
      }
    ],
    milestones: [
      {
        year: "2007",
        title: "School founded",
        description: "St. Jacinta begins its journey in Mwiki, Kasarani Phase 3."
      },
      {
        year: "Early Years",
        title: "Started with 3 learners and 1 teacher",
        description: "A humble beginning shaped a culture of care, attentiveness, and resilience."
      },
      {
        year: "Transition",
        title: "Moved from 8-4-4 to CBC",
        description: "The school adapted to the current national curriculum while keeping its strong learner focus."
      },
      {
        year: "Growth",
        title: "Expanded to over 300 learners",
        description: "Steady family trust helped the school become a respected local learning community."
      },
      {
        year: "Today",
        title: "Serving learners up to Grade 9",
        description: "The school now supports children further through the junior school stage."
      }
    ],
    coCurricular: [
      "Creative learner activities",
      "School life events rooted in values",
      "Games and wellness experiences",
      "Team-based activities that build confidence"
    ],
    gallery: [
      {
        src: "/st-jacinta/1.jpeg",
        alt: "Learners on a school trip at St. Jacinta",
        category: "Trips"
      },
      {
        src: "/st-jacinta/graduation.jpeg",
        alt: "Graduation celebration moment at St. Jacinta",
        category: "Graduation"
      },
      {
        src: "/st-jacinta/graduation2.jpeg",
        alt: "Another graduation highlight at St. Jacinta",
        category: "Graduation"
      },
      {
        src: "/st-jacinta/5.jpeg",
        alt: "St. Jacinta learners enjoying an educational trip experience",
        category: "Trips"
      },
      {
        src: "/st-jacinta/2.jpeg",
        alt: "Trip day moments with learners from St. Jacinta",
        category: "Trips"
      },
      {
        src: "/st-jacinta/3.jpeg",
        alt: "Outdoor school trip activity with St. Jacinta learners",
        category: "Trips"
      },
      {
        src: "/st-jacinta/4.jpeg",
        alt: "Shared trip experience with St. Jacinta learners",
        category: "Trips"
      },
      {
        src: "/st-jacinta/gallery-1.jpg",
        alt: "Kindergarten learning at St. Jacinta",
        category: "Learning"
      },
      {
        src: "/st-jacinta/gallery-2.jpg",
        alt: "Primary classroom learning at St. Jacinta",
        category: "Learning"
      },
      {
        src: "/st-jacinta/gallery-3.jpg",
        alt: "Kindergarten school life at St. Jacinta",
        category: "School Life"
      },
      {
        src: "/st-jacinta/gallery-4.jpg",
        alt: "Junior secondary learning at St. Jacinta",
        category: "Learning"
      },
      {
        src: "/st-jacinta/gallery-5.jpg",
        alt: "Junior secondary school moment at St. Jacinta",
        category: "Events"
      },
      {
        src: "/st-jacinta/gallery-6.jpg",
        alt: "Classroom environment at St. Jacinta",
        category: "Facilities"
      }
    ],
    transport: {
      eyebrow: "School Transport",
      title: "Transport support that helps families begin and end the school day with greater ease.",
      description:
        "St. Jacinta's transport offering is presented as part of a wider family-support experience, helping parents feel more confident about movement, timing, and the daily rhythm of school life.",
      image: "/st-jacinta/transport.jpg",
      imageAlt: "St. Jacinta school buses supporting learner transport",
      availabilityNote:
        "The transport team helps reduce daily pressure for families by supporting more dependable pick-up and drop-off coordination.",
      highlights: [
        { label: "Daily Rhythm", value: "Smoother school-day coordination" },
        { label: "Family Support", value: "Less stress around movement and timing" },
        { label: "School Activities", value: "Useful for trips and shared outings" }
      ],
      contactNote:
        "Families interested in routes, availability, or transport planning are encouraged to contact the school directly for the latest guidance.",
      ctaLabel: "WhatsApp Us",
      ctaHref: "https://wa.me/254722648983",
      features: [
        {
          title: "Dependable coordination",
          description: "Transport planning supports a more organised start and end to the day for both learners and families."
        },
        {
          title: "Support for school activities",
          description: "The school bus system also strengthens coordination for trips, visits, and shared school experiences."
        },
        {
          title: "Parent-friendly communication",
          description: "Families can speak with the school directly to confirm practical transport arrangements and current availability."
        }
      ],
      supportingImages: [
        {
          src: "/st-jacinta/transport2.jpg",
          alt: "School transport also supports smoother coordination for learner movement, visits, and organised school-day planning.",
          label: "Transport in Action"
        },
        {
          src: "/st-jacinta/SchoolEnviron.jpeg",
          alt: "Learners boarding the school bus at St. Jacinta",
          label: "Boarding Time"
        }
      ]
    },
    admissions: {
      intro:
        "Families looking for a caring, disciplined, and growth-oriented learning environment are warmly welcome to begin with a school visit and conversation.",
      steps: [
        "Contact the school for an initial admissions conversation.",
        "Visit the school to understand the environment and learning culture.",
        "Submit learner details and supporting documents.",
        "Complete an assessment or interview where applicable.",
        "Receive admission confirmation and joining guidance."
      ],
      requirements: [
        "Copy of the learner's birth certificate",
        "Previous school report where applicable",
        "Parent or guardian contact details",
        "Passport photos if required"
      ],
      familyNote:
        "For the fastest response, families are encouraged to call or WhatsApp the school directly."
    },
    contact: {
      phone: "0727161133",
      directorPhones: ["0722648983"],
      email: "stjacintas@gmail.com",
      emailSecondary: ["stjacintaschool2020@gmail.com"],
      whatsapp: "0722648983",
      address: "Mwiki, Kasarani Phase 3",
      mapLabel: "Mwiki, Kasarani Phase 3",
      mapQuery: "Mwiki, Kasarani Phase 3, Nairobi, Kenya"
    }
  },
  "king-david": {
    id: "king-david",
    name: "King David School",
    shortName: "King David",
    initials: "KD",
    founded: "",
    location: "Juja (Milima-ini)",
    director: "Agness Wairimu Kamithi",
    motto: "In Christ in Africa",
    tagline: "Pre-Primary and Primary education in a learner-friendly environment, built on Christian values.",
    seoDescription:
      "King David Pre-Primary and Primary School in Juja (Milima-ini) offers Play Group, PP1-PP2 and Grade 1-6 with Christian values, CBC-compliant learning and affordable fees.",
    siteUrl: "https://www.kingdavidschool.sc.ke",
    domains: ["kingdavidschool.sc.ke", "www.kingdavidschool.sc.ke", "localhost:3001"],
    logo: "/king-david/logo.png",
    heroImage: "/king-david/hero.jpg",
    heroImageFit: "cover",
    heroImagePosition: "center center",
    theme: {
      primary: "#0F3E67",
      secondary: "#C63A3A",
      accent: "#FFFFFF",
      surface: "#F5F7FA",
      tint: "#E8F1F9",
      text: "#0F172A",
      panel: "#FFFFFF"
    },
    topBar: {
      announcement: "Admission is open for Play Group, PP1-PP2 and Grade 1-6. Call the office to book a visit.",
      items: ["Play Group to Grade 6", "CBC Compliant Centre", "Affordable Fees"],
      ctaLabel: "Plan a Visit"
    },
    hero: {
      eyebrow: "Admission is open. Pre-Primary and Primary.",
      intro:
        "King David Pre-Primary and Primary School is situated in Juja, in a learner-friendly environment away from the hustle and bustle of Juja Township.",
      primaryCta: "Apply to King David",
      secondaryCta: "View Levels",
      titleLines: ["King David", "Pre-Primary & Primary School"],
      backgroundImages: [
        "/king-david/gallery-3.jpg",
        "/king-david/gallery-5.jpg",
        "/king-david/gallery-6.jpg"
      ],
      profiles: [
        {
          name: "Christian Values",
          role: "Discipline",
          note: "Christian values underpin a moral sense of right and wrong in every learner.",
          image: "/king-david/gallery-1.jpg"
        },
        {
          name: "Academic Success",
          role: "CBC Compliant",
          note: "A long history of academic success in a new-curriculum CBC compliant centre.",
          image: "/king-david/gallery-5.jpg"
        },
        {
          name: "Play and Activities",
          role: "Fields and Extra-Curricular",
          note: "Beautiful and ample playing fields and a wide range of extra-curricular activities.",
          image: "/king-david/gallery-6.jpg"
        }
      ]
    },
    summary:
      "King David Pre-Primary and Primary School in Juja (Milima-ini) offers Play Group, PP1-PP2 and Grade 1-6, with Christian discipline, CBC-compliant learning and high quality education at very affordable fees.",
    history:
      "King David Pre-Primary and Primary School is situated in Juja. It is located in a learner-friendly environment away from the hustle and bustle of Juja Township, off the Nairobi-Thika road at Juja Town, at the turn into the Juja Farm road. King David has a sister school, St. Jacinta Junior Christian School, at Kasarani - Mwiki.",
    mission:
      "To provide high quality, Christ-centred education at very affordable fees that builds discipline, strong values and academic success.",
    vision:
      "To be a trusted pre-primary and primary school where learners grow in faith, knowledge and character.",
    leadershipNote:
      "Director Agness Wairimu Kamithi leads the school with a focus on Christian discipline, academic success and care for every learner.",
    learnerFocus:
      "Christian discipline, a strong academic record, CBC-compliant learning, play, and a wide range of extra-curricular activities.",
    curriculum: [
      "Play Group",
      "PP1 - PP2",
      "Grade 1 - Grade 3",
      "Grade 4 - Grade 6"
    ],
    academicSections: [
      {
        title: "Play Group and Pre-Primary",
        description:
          "Play Group, PP1 and PP2 welcome our youngest learners into a caring, learner-friendly environment where they build confidence, routines and early skills through play and guided learning.",
        image: "/king-david/gallery-1.jpg",
        alt: "Pre-primary learning at King David"
      },
      {
        title: "Lower Primary",
        description:
          "Grade 1 to Grade 3 learners follow the CBC with steady teacher support, Christian values and a strong foundation in reading, writing and numeracy.",
        image: "/king-david/gallery-2.jpg",
        alt: "Lower primary learning at King David"
      },
      {
        title: "Upper Primary",
        description:
          "Grade 4 to Grade 6 learners build on that foundation with discipline, academic focus and a wide range of extra-curricular activities.",
        image: "/king-david/gallery-5.jpg",
        alt: "Upper primary learners at King David"
      }
    ],
    directorMessage: {
      heading: "A message to families",
      paragraphs: [
        "King David Pre-Primary and Primary School is built on Christian values that give every child a moral sense of right and wrong. We combine discipline with a long history of academic success.",
        "We are a CBC compliant centre offering high quality education at very affordable fees, paid twice per term: at the beginning of term and mid-term. We warmly welcome you to visit us in Juja."
      ],
      image: "/king-david/gallery-3.jpg",
      imageAlt: "Learners at King David",
      role: "Director",
      signature: "Agness Wairimu Kamithi"
    },
    stats: [
      { label: "Levels", value: "Play Group - Grade 6", icon: "graduation-cap" },
      { label: "Curriculum", value: "CBC Compliant", icon: "book-open" },
      { label: "Fees", value: "Paid Twice Per Term", icon: "calendar" },
      { label: "Location", value: "Juja (Milima-ini)", icon: "map-pin" }
    ],
    differentiators: [
      {
        title: "Discipline",
        description: "Christian values underpin a moral sense of right and wrong.",
        icon: "cross"
      },
      {
        title: "Academic success",
        description: "A long history of academic success.",
        icon: "trophy"
      },
      {
        title: "Playing fields",
        description: "Beautiful and ample playing fields.",
        icon: "sparkles"
      },
      {
        title: "Efficient transport",
        description: "An efficient transport system for learners.",
        icon: "compass"
      },
      {
        title: "Extra-curricular activities",
        description: "A wide range of extra-curricular activities.",
        icon: "star"
      },
      {
        title: "CBC compliant",
        description: "A new curriculum CBC compliant centre.",
        icon: "book-open"
      },
      {
        title: "Affordable fees",
        description: "High quality education at very affordable fees, paid twice per term: at the beginning of term and mid-term.",
        icon: "heart-handshake"
      }
    ],
    programs: [
      {
        title: "Play Group",
        summary: "A gentle start to school life in a learner-friendly environment.",
        bullets: ["Play-based learning", "Caring teachers", "Early routines"]
      },
      {
        title: "PP1 - PP2",
        summary: "Pre-primary learning that prepares children for Grade 1 under the CBC.",
        bullets: ["CBC-aligned activities", "Early literacy and numeracy", "Christian values"]
      },
      {
        title: "Grade 1 - Grade 6",
        summary: "Primary education with discipline, academic focus and a wide range of extra-curricular activities.",
        bullets: ["CBC compliant", "Strong academic record", "Sports and activities"]
      }
    ],
    values: [
      {
        title: "Discipline",
        description: "Christian values underpin a moral sense of right and wrong.",
        icon: "cross"
      },
      {
        title: "Academic success",
        description: "A long history of results that families can trust.",
        icon: "trophy"
      },
      {
        title: "Active life",
        description: "Ample playing fields and extra-curricular activities for every learner.",
        icon: "star"
      },
      {
        title: "Affordable quality",
        description: "High quality education at very affordable fees.",
        icon: "heart-handshake"
      }
    ],
    milestones: [
      {
        year: "Today",
        title: "Pre-Primary and Primary",
        description: "King David offers Play Group, PP1-PP2 and Grade 1-6 in Juja (Milima-ini)."
      },
      {
        year: "Sister school",
        title: "St. Jacinta Junior Christian School",
        description: "Our sister school is located at Kasarani - Mwiki."
      }
    ],
    coCurricular: [
      "A wide range of extra-curricular activities",
      "Beautiful and ample playing fields",
      "Sport and physical development activities",
      "Christian values and character growth"
    ],
    gallery: [
      {
        src: "/king-david/gallery-1.jpg",
        alt: "Pre-primary learning at King David",
        category: "Learning"
      },
      {
        src: "/king-david/gallery-2.jpg",
        alt: "Classroom learning at King David",
        category: "Learning"
      },
      {
        src: "/king-david/gallery-4.jpeg",
        alt: "Learners on an educational trip at King David",
        category: "Events"
      },
      {
        src: "/king-david/gallery-3.jpg",
        alt: "Learner event and participation at King David",
        category: "Events"
      },
      {
        src: "/king-david/gallery-5.jpg",
        alt: "School life at King David",
        category: "School Life"
      },
      {
        src: "/king-david/gallery-6.jpg",
        alt: "Classroom environment at King David",
        category: "Facilities"
      }
    ],
    transport: {
      eyebrow: "School Transport",
      title: "An efficient transport system for King David learners.",
      description:
        "King David runs an efficient transport system that supports daily learner movement and school trips.",
      image: "/king-david/transport.jpg",
      imageAlt: "King David school buses during a learner trip",
      availabilityNote:
        "Call the office for routes, availability and transport fees.",
      highlights: [
        { label: "Reliable", value: "Efficient transport system" },
        { label: "School Trips", value: "Support for planned outings" },
        { label: "Daily Routine", value: "A steady rhythm for families" }
      ],
      contactNote:
        "For route guidance and availability, call or message the school office.",
      ctaLabel: "WhatsApp Us",
      ctaHref: "https://wa.me/254722648963",
      features: [
        {
          title: "Efficient transport",
          description: "A dependable transport system for learners travelling to and from school."
        },
        {
          title: "Practical help for families",
          description: "Reduces transport uncertainty for parents."
        },
        {
          title: "Trip-day readiness",
          description: "School transport also supports outings and shared school activities."
        }
      ]
    },
    featuredVideo: {
      eyebrow: "Kindergarten Graduation",
      title: "A pre-primary milestone at King David.",
      description:
        "This kindergarten graduation highlight shows the celebration, confidence and care behind King David's pre-primary learners.",
      src: "/king-david/kindergarten-graduation.mp4",
      poster: "/king-david/gallery-4.jpeg",
      label: "Pre-Primary Milestone",
      caption: "Kindergarten graduation highlight at King David.",
      highlights: [
        { label: "Learner Milestone", value: "A proud early-years graduation moment" },
        { label: "School Culture", value: "Celebration alongside Christian values" },
        { label: "Family View", value: "A warm look at pre-primary life" }
      ],
      ctaLabel: "Explore the Gallery",
      ctaHref: "/gallery"
    },
    admissions: {
      intro:
        "Admission is open for Play Group, PP1-PP2 and Grade 1-6. Fees are paid twice per term: at the beginning of term and mid-term.",
      steps: [
        "Call the school office to ask about admission.",
        "Visit the school in Juja (Milima-ini) to meet the team.",
        "Submit learner details and supporting documents.",
        "Receive admission confirmation and reporting guidance."
      ],
      requirements: [
        "Copy of the learner's birth certificate",
        "Previous school report where applicable",
        "Parent or guardian contact details",
        "Passport photos if required"
      ],
      familyNote:
        "Call the office on 0722 648 963, 0705 483 958 or 0728 388 072 for the quickest admissions support."
    },
    contact: {
      phone: "0722648963",
      directorPhones: ["0705483958", "0728388072"],
      email: "admissions@kingdavidschool.sc.ke",
      whatsapp: "0722648963",
      address: "Juja (Milima-ini), off the Nairobi-Thika road",
      mapLabel: "Juja (Milima-ini)",
      mapQuery: "Juja Farm Road, Juja, Kenya"
    }
  }
};

export const defaultSchoolId: SchoolId = "st-jacinta";

export const schoolHostMap = {
  "stjacintaschool.sc.ke": "st-jacinta",
  "www.stjacintaschool.sc.ke": "st-jacinta",
  "kingdavidschool.sc.ke": "king-david",
  "www.kingdavidschool.sc.ke": "king-david",
  "localhost:3000": "st-jacinta",
  "127.0.0.1:3000": "st-jacinta",
  "localhost:3001": "king-david",
  "127.0.0.1:3001": "king-david",
  localhost: "st-jacinta",
  "127.0.0.1": "st-jacinta"
} satisfies Record<string, SchoolId>;
