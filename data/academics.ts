import type { SchoolId } from "@/data/schools";

export type AcademicMenuItem = {
  id: string;
  label: string;
  href: string;
  description: string;
};

export type AcademicPhoto = {
  src: string;
  alt: string;
};

export type AcademicDetailSection = {
  id: string;
  label: string;
  cardTitle: string;
  cardSummary: string;
  heroImage: string;
  heroAlt: string;
  paragraphs: string[];
  listTitle?: string;
  listItems?: string[];
  secondaryImage?: string;
  secondaryImageAlt?: string;
  assessmentTitle?: string;
  assessmentIntro?: string;
  assessmentItems?: string[];
  photoGalleryTitle?: string;
  photoGallery?: AcademicPhoto[];
  ctaTitle?: string;
  ctaParagraphs?: string[];
  ctaImage?: string;
  ctaImageAlt?: string;
  ctaLinkLabel?: string;
  ctaLinkHref?: string;
};

export type AcademicPageContent = {
  heading: string;
  intro: string;
  sections: AcademicDetailSection[];
};

export function getAcademicSectionHref(sectionId: string) {
  return `/academics/${sectionId}`;
}

export const academicPageContentBySchool: Record<SchoolId, AcademicPageContent> = {
  "st-jacinta": {
    heading: "Academics",
    intro: "Join us for CBC learning, strong values, and a clear path from Kindergarten to Junior Secondary.",
    sections: [
      {
        id: "kindergarten",
        label: "Kindergarten",
        cardTitle: "Kindergarten",
        cardSummary:
          "A warm, joyful introduction to school life where young children begin learning through care, structure, play, and guided discovery.",
        heroImage: "/st-jacinta/hero.jpg",
        heroAlt: "Kindergarten learners at St. Jacinta",
        paragraphs: [
          "Our Kindergarten department is designed to help children settle confidently into school life within a friendly and caring Christian environment. At this early stage, we place strong emphasis on language growth, social development, routines, confidence, and joyful participation in learning.",
          "Children are guided by attentive teachers who help them grow through play-based activities, early literacy, early numeracy, songs, stories, structured classroom routines, and daily interaction with their peers.",
          "We want every child to feel safe, known, and encouraged. The goal is to build a strong early foundation that supports school readiness and a smooth transition into the next level."
        ],
        listTitle: "We have different kindergarten levels designed for progressive early learning:",
        listItems: [
          "Playgroup - early socialisation, guided routines, and confidence-building",
          "Baby Class - early language development, interaction, and classroom readiness",
          "PP1 - foundational literacy, numeracy, creativity, and discovery learning",
          "PP2 - stronger school readiness and preparation for a confident transition into primary school"
        ],
        secondaryImage: "/st-jacinta/gallery-1.jpg",
        secondaryImageAlt: "Early years classroom activity at St. Jacinta",
        assessmentTitle: "Kindergarten Assessments",
        assessmentIntro:
          "Children in the early years are supported through age-appropriate assessment methods that help teachers monitor progress while keeping learning engaging and child-friendly.",
        assessmentItems: [
          "Continuous classroom observation and teacher guidance",
          "CBC-aligned early years learning activities",
          "Foundational language and numeracy progress checks",
          "Practical, creative, and social development reviews",
          "Parent-teacher feedback on progress and readiness"
        ],
        photoGalleryTitle: "Our Kindergarten in Photos",
        photoGallery: [
          {
            src: "/st-jacinta/gallery-1.jpg",
            alt: "Kindergarten activity at St. Jacinta"
          },
          {
            src: "/st-jacinta/gallery-3.jpg",
            alt: "Kindergarten classroom moments at St. Jacinta"
          }
        ],
        ctaTitle: "Take the Next Step",
        ctaParagraphs: [
          "Families looking for a caring, structured, and child-friendly early years environment are warmly welcome to learn more about our Kindergarten pathway.",
          "Admissions are open, and parents or guardians may contact the school directly to book a visit, ask questions, and begin the admission process."
        ],
        ctaImage: "/st-jacinta/gallery-1.jpg",
        ctaImageAlt: "Kindergarten learners in class at St. Jacinta",
        ctaLinkLabel: "View Admission Requirements and Procedure",
        ctaLinkHref: "/admissions"
      },
      {
        id: "primary",
        label: "Primary",
        cardTitle: "Primary",
        cardSummary:
          "A steady primary pathway focused on strong foundations, disciplined routines, and consistent CBC progress across each level.",
        heroImage: "/st-jacinta/gallery-2.jpg",
        heroAlt: "Primary learners in class at St. Jacinta",
        paragraphs: [
          "The Primary section is built to help learners grow in literacy, numeracy, communication, responsibility, and confidence within a structured CBC environment. Teachers guide children carefully so that progress remains steady and meaningful across each grade.",
          "At this stage, children are encouraged to think clearly, read widely, express themselves well, and strengthen the habits that support good learning. Classroom routines, assignments, and teacher support are all designed to improve consistency and understanding.",
          "Alongside academic growth, the school continues to nurture discipline, Christian values, respectful conduct, and positive learner attitudes."
        ],
        listTitle: "The Primary section places clear emphasis on:",
        listItems: [
          "Strong literacy and numeracy development",
          "CBC-aligned learning experiences and class participation",
          "Teacher guidance, progress follow-up, and learner support",
          "Discipline, confidence, and personal responsibility"
        ],
        secondaryImage: "/st-jacinta/gallery-6.jpg",
        secondaryImageAlt: "Primary classroom environment at St. Jacinta",
        assessmentTitle: "Primary Learning Support",
        assessmentIntro:
          "Learners in the Primary section are supported through regular classwork, continuous progress tracking, and steady teacher feedback.",
        assessmentItems: [
          "CBC classroom assessments and practical activities",
          "Homework guidance and progress monitoring",
          "Reading, writing, and numeracy reinforcement",
          "Teacher-parent communication where support is needed"
        ],
        photoGalleryTitle: "Primary Learning in Focus",
        photoGallery: [
          {
            src: "/st-jacinta/gallery-4.jpg",
            alt: "Primary academic activity at St. Jacinta"
          },
          {
            src: "/st-jacinta/gallery-5.jpg",
            alt: "Primary learners building confidence at St. Jacinta"
          }
        ]
      },
      {
        id: "junior-secondary",
        label: "Junior Secondary",
        cardTitle: "Junior Secondary",
        cardSummary:
          "A focused junior secondary pathway that helps learners grow in maturity, subject confidence, and readiness for the next academic stage.",
        heroImage: "/st-jacinta/gallery-4.jpg",
        heroAlt: "Junior secondary learners at St. Jacinta",
        paragraphs: [
          "Our Junior Secondary section supports learners up to Grade 9 and helps them move through a more advanced stage of learning with confidence, discipline, and closer academic focus. At this level, learners are encouraged to think more independently while still benefiting from teacher guidance and structure.",
          "Greater attention is given to subject understanding, responsibility, study habits, and the ability to engage seriously with schoolwork. The school aims to make this transition stage calm, supportive, and well guided for both learners and parents.",
          "By combining academic support with values-based formation, St. Jacinta helps learners grow into more responsible and capable young people who are ready for the next step."
        ],
        listTitle: "In Junior Secondary, learners are supported through:",
        listItems: [
          "Stronger subject engagement and guided study habits",
          "Teacher mentorship and academic follow-up",
          "Confidence-building, discipline, and responsibility",
          "Preparation for the transition beyond Grade 9"
        ],
        secondaryImage: "/st-jacinta/gallery-5.jpg",
        secondaryImageAlt: "Junior secondary learning environment at St. Jacinta",
        assessmentTitle: "Junior Secondary Development",
        assessmentIntro:
          "At this stage, the school focuses on deeper understanding, academic accountability, and readiness for the next level.",
        assessmentItems: [
          "CBC-aligned subject assessments and learning tasks",
          "Teacher guidance on study habits and consistency",
          "Academic support where learners need reinforcement",
          "Character, discipline, and transition readiness"
        ],
        photoGalleryTitle: "Junior Secondary in Focus",
        photoGallery: [
          {
            src: "/st-jacinta/gallery-2.jpg",
            alt: "Junior secondary classroom engagement at St. Jacinta"
          },
          {
            src: "/st-jacinta/gallery-6.jpg",
            alt: "Classroom environment supporting junior secondary learners at St. Jacinta"
          }
        ]
      }
    ]
  },
  "king-david": {
    heading: "Academics",
    intro: "Explore the Play Group, Pre-Primary and Primary levels offered at King David School, delivered through the CBC curriculum.",
    sections: [
      {
        id: "pre-primary",
        label: "Play Group & Pre-Primary",
        cardTitle: "Play Group & Pre-Primary",
        cardSummary:
          "A learner-friendly start for our youngest children in Play Group, PP1 and PP2, built on care, routine and Christian values.",
        heroImage: "/king-david/gallery-1.jpg",
        heroAlt: "Pre-primary learners at King David School",
        paragraphs: [
          "King David welcomes young learners into a learner-friendly environment away from the hustle and bustle of Juja Township, where they settle in with care, clear routines and teacher support.",
          "Learning follows the new CBC curriculum, helping children build early literacy, numeracy, social skills and a moral sense of right and wrong."
        ],
        listTitle: "Pre-Primary focuses on:",
        listItems: [
          "Play Group, PP1 and PP2 learning",
          "CBC-compliant early learning",
          "Christian values and discipline",
          "Play and activity on ample, beautiful playing fields"
        ],
        secondaryImage: "/king-david/gallery-4.jpeg",
        secondaryImageAlt: "Young learners at King David School",
        assessmentTitle: "Early Learning Support",
        assessmentIntro:
          "Young learners benefit from guided routines, caring teachers and a steady environment that helps them settle, progress and build confidence.",
        assessmentItems: [
          "CBC-aligned classroom activities and learner follow-up",
          "Teacher guidance on routines and participation",
          "A caring, disciplined environment",
          "Extra-curricular activities suited to young learners"
        ],
        photoGalleryTitle: "Pre-Primary in Focus",
        photoGallery: [
          {
            src: "/king-david/gallery-4.jpeg",
            alt: "Learners during an activity at King David"
          },
          {
            src: "/king-david/gallery-1.jpg",
            alt: "Classroom engagement at King David"
          }
        ]
      },
      {
        id: "lower-primary",
        label: "Lower Primary",
        cardTitle: "Lower Primary (Grade 1-3)",
        cardSummary:
          "Grade 1 to 3 learners build strong foundations through the CBC curriculum, discipline and Christian values.",
        heroImage: "/king-david/hero.jpg",
        heroAlt: "Lower primary learning at King David School",
        paragraphs: [
          "In Lower Primary, learners build solid foundations in reading, writing, numeracy and the wider CBC learning areas, supported by disciplined and caring teachers.",
          "Christian values underpin a moral sense of right and wrong, helping learners grow in character alongside academics."
        ],
        listTitle: "Lower Primary encourages:",
        listItems: [
          "Strong literacy and numeracy foundations",
          "CBC-compliant learning",
          "Discipline and good habits",
          "Participation in a wide range of extra-curricular activities"
        ],
        secondaryImage: "/king-david/gallery-6.jpg",
        secondaryImageAlt: "Lower primary classroom at King David",
        assessmentTitle: "Lower Primary Support",
        assessmentIntro:
          "Learners are guided with regular follow-up so that progress is steady and confidence grows term by term.",
        assessmentItems: [
          "CBC-aligned classroom tasks and assessment",
          "Teacher guidance and learner follow-up",
          "Positive learner habits and discipline",
          "High quality education at very affordable fees"
        ],
        photoGalleryTitle: "Lower Primary in Focus",
        photoGallery: [
          {
            src: "/king-david/gallery-3.jpg",
            alt: "Learners taking part in an event at King David"
          },
          {
            src: "/king-david/gallery-6.jpg",
            alt: "Classroom environment at King David"
          }
        ]
      },
      {
        id: "upper-primary",
        label: "Upper Primary",
        cardTitle: "Upper Primary (Grade 4-6)",
        cardSummary:
          "Grade 4 to 6 learners continue a long tradition of academic success, grounded in discipline and Christian values.",
        heroImage: "/king-david/gallery-5.jpg",
        heroAlt: "Upper primary learners at King David School",
        paragraphs: [
          "Upper Primary builds on earlier learning with more depth across the CBC learning areas, preparing learners for the next stage of their education.",
          "King David has a long history of academic success, supported by an efficient transport system, ample playing fields and a wide range of extra-curricular activities."
        ],
        listTitle: "Upper Primary is supported through:",
        listItems: [
          "Academic success and consistent study habits",
          "Discipline and Christian values",
          "Sports and extra-curricular activities",
          "Efficient transport for learners"
        ],
        secondaryImage: "/king-david/gallery-2.jpg",
        secondaryImageAlt: "Upper primary learners at King David",
        assessmentTitle: "Upper Primary Guidance",
        assessmentIntro:
          "Learners receive guidance in responsibility, confidence and academic habits as they approach the end of primary school.",
        assessmentItems: [
          "Teacher mentorship and guidance",
          "Discipline, responsibility and positive habits",
          "Confidence-building through participation",
          "Fees paid twice per term, at the beginning and mid-term"
        ],
        photoGalleryTitle: "Upper Primary in Focus",
        photoGallery: [
          {
            src: "/king-david/gallery-1.jpg",
            alt: "Learning environment at King David"
          },
          {
            src: "/king-david/gallery-5.jpg",
            alt: "Learner participation at King David"
          }
        ]
      }
    ]
  }
};

export function getAcademicSectionById(schoolId: SchoolId, sectionId: string) {
  return academicPageContentBySchool[schoolId].sections.find((section) => section.id === sectionId);
}

export function getAcademicMenuItems(schoolId: SchoolId): AcademicMenuItem[] {
  return academicPageContentBySchool[schoolId].sections.map((section) => ({
    id: section.id,
    label: section.label,
    href: getAcademicSectionHref(section.id),
    description: section.cardSummary
  }));
}
