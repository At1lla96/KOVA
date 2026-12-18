import type { CollectionItem } from "@/types/store";

export const COLLECTIONS: CollectionItem[] = [
  {
    slug: "keyboards",
    name: { ro: "Tastaturi CNC", en: "CNC Keyboards" },
    description: {
      ro: "65%, 75% și numpad wireless frezate din aluminiu 6063-T6.",
      en: "65%, 75%, and wireless numpads milled from 6063-T6 aluminum.",
    },
    image: "/images/products/kova-65-obsidian.webp",
    countLabel: { ro: "3 modele", en: "3 models" },
  },
  {
    slug: "switches-keycaps",
    name: { ro: "Switch-uri & Taste", en: "Switches & Keycaps" },
    description: {
      ro: "Profiluri acustice calibrate și PBT mat gros de 1,6 mm.",
      en: "Tuned acoustic switch packs and 1.6 mm thick matte PBT caps.",
    },
    image: "/images/products/switches-linear.webp",
    countLabel: { ro: "3 articole", en: "3 items" },
  },
  {
    slug: "desk-instruments",
    name: { ro: "Instrumente de Birou", en: "Desk Instruments" },
    description: {
      ro: "Encoder din alamă, fetru merinos de 4 mm și cabluri CNC.",
      en: "Brass rotary dials, 4 mm merino felt mats, and CNC cables.",
    },
    image: "/images/products/kova-dial.webp",
    countLabel: { ro: "3 articole", en: "3 items" },
  },
  {
    slug: "bundles",
    name: { ro: "Seturi Curate", en: "Curated Sets" },
    description: {
      ro: "Configurații complete pentru birou cu economie directă.",
      en: "Coordinated desk foundations with direct bundle savings.",
    },
    image: "/images/products/architect-bundle.webp",
    countLabel: { ro: "1 set", en: "1 set" },
  },
];
