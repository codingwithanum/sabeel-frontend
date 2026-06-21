import quran from "../assets/images/Quran.jpg";
import tajweed from "../assets/images/tajweed2.png";
import hifz from "../assets/images/hifz.png";
import islamicStudies from "../assets/images/islamicstudies.webp";
import arabic from "../assets/images/arabic.webp";
import kids from "../assets/images/kidscourse.png";

export type Course = {
  title: string;
  description: string;
  duration: string;
  students: string;
  image: string;

  // extra detail page fields
  level?: string;
  language?: string;
  details?: string;
  learn?: string[];
};

export const courses: Course[] = [
  {
    title: "Quran Reading",
    description: "Learn correct Quran recitation with Tajweed rules.",
    duration: "3 Months",
    students: "120+ Students",
    image: quran,
    level: "Beginner",
    language: "Urdu / English",
    details:
      "This course is designed for beginners who want to learn Quran reading from basic alphabets to fluent recitation with proper Tajweed rules.",
    learn: [
      "Arabic alphabets & pronunciation",
      "Basic Tajweed rules",
      "Fluent Quran reading",
      "Short Surahs practice",
    ],
  },
  {
    title: "Tajweed Course",
    description: "Master pronunciation and recitation beautifully.",
    duration: "4 Months",
    students: "90+ Students",
    image: tajweed,
    level: "Intermediate",
    language: "Urdu / English",
    details:
      "Learn advanced Tajweed rules including articulation points and pronunciation correction.",
    learn: [
      "Makharij (articulation points)",
      "Rules of Noon & Meem",
      "Heavy & light letters",
      "Practical recitation training",
    ],
  },
  {
    title: "Hifz Program",
    description: "Memorize the Quran with expert guidance.",
    duration: "12 Months",
    students: "60+ Students",
    image: hifz,
    level: "Advanced",
    language: "Urdu / Arabic",
    details: "A structured memorization program with revision plans.",
    learn: [
      "Daily memorization plan",
      "Revision techniques",
      "Strong retention methods",
      "Surah-by-surah Hifz",
    ],
  },
  {
    title: "Islamic Studies",
    description: "Learn Aqeedah, Fiqh, Hadith, and Islamic history.",
    duration: "6 Months",
    students: "150+ Students",
    image: islamicStudies,
    level: "All Levels",
    language: "Urdu / English",
    details:
      "Comprehensive Islamic education covering Aqeedah, Fiqh, Seerah, and Hadith.",
    learn: ["Aqeedah", "Fiqh", "Seerah", "Hadith"],
  },
  {
    title: "Arabic Language",
    description: "Understand Quranic Arabic from beginner to advanced.",
    duration: "5 Months",
    students: "80+ Students",
    image: arabic,
    level: "Beginner to Advanced",
    language: "Arabic / Urdu",
    details:
      "Learn Arabic grammar and vocabulary to understand the Quran directly.",
    learn: ["Grammar", "Vocabulary", "Sentence structure", "Quranic Arabic"],
  },
  {
    title: "Kids Islamic Course",
    description: "Special Islamic learning program designed for kids.",
    duration: "2 Months",
    students: "200+ Students",
    image: kids,
    level: "Kids",
    language: "Urdu",
    details: "Fun and interactive Islamic learning designed for children.",
    learn: ["Duas", "Short Surahs", "Islamic stories", "Moral values"],
  },
];