import type { LocalizedText } from "@/types/store";

export type DemoReview = {
  id: string;
  author: string;
  role: LocalizedText;
  productName: string;
  rating: number;
  quote: LocalizedText;
  date: string;
};

export const DEMO_REVIEWS: DemoReview[] = [
  {
    id: "r1",
    author: "Andrei M.",
    role: { ro: "Arhitect software · Cluj", en: "Software Architect · Cluj" },
    productName: "KOVA-65 Obsidian",
    rating: 5,
    quote: {
      ro: "Sunetul este incredibil de curat, fără ecou metalic. După două luni cu switch-uri liniare nu mă mai pot întoarce la plastic.",
      en: "Remarkably clean acoustics with zero hollow ping. After two months on linear switches, I can’t go back to plastic boards.",
    },
    date: "2026-11",
  },
  {
    id: "r2",
    author: "Elena P.",
    role: { ro: "Product Designer · București", en: "Product Designer · Bucharest" },
    productName: "The Architect Set",
    rating: 5,
    quote: {
      ro: "Marginea șanfrenată și fetrul de lână schimbă complet cum se simte biroul dimineața. Encoder-ul pentru zoom în Figma a devenit reflex.",
      en: "The chamfered edge and thick wool felt transform the whole desk. Using the knurled brass dial for Figma zoom is pure muscle memory now.",
    },
    date: "2026-10",
  },
  {
    id: "r3",
    author: "Vlad T.",
    role: { ro: "Director de imagine · Timișoara", en: "Cinematographer · Timișoara" },
    productName: "KOVA-DIAL CNC",
    rating: 5,
    quote: {
      ro: "Greutatea de 440 g îl face să stea lipit de birou când derulez timeline-ul. Finisaj impecabil, zero joc pe ax.",
      en: "At 440 grams it stays planted while scrubbing video timelines. Zero wobble on the spindle and crisp machining everywhere.",
    },
    date: "2026-11",
  },
];
