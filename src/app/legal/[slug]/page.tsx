import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalClient, type LegalPageData } from "@/components/layout/LegalClient";

const PAGES: Record<string, LegalPageData> = {
  privacy: {
    title: {
      ro: "Politica de confidențialitate (GDPR)",
      en: "Privacy Notice (GDPR)",
    },
    updated: "2026-12-18",
    sections: [
      {
        heading: {
          ro: "1. Operator & date provizorii",
          en: "1. Controller & provisional demo details",
        },
        body: {
          ro: "KOVA Instruments S.R.L. (date demonstrative: CUI RO00000000, Nr. Reg. Com. J35/0000/2026, sediu social Str. Fabricii nr. 14, Timișoara, județul Timiș) este un proiect demonstrativ de portofoliu. Nicio comandă nu este procesată real și nu transmitem date către servere terțe.",
          en: "KOVA Instruments S.R.L. (demo placeholders: Tax ID RO00000000, Reg. Com. J35/0000/2026, registered office Str. Fabricii 14, Timișoara, Timiș) is a portfolio demonstration project. No real order is processed and no personal data is transmitted to external servers.",
        },
      },
      {
        heading: {
          ro: "2. Fonturi & transferuri externe",
          en: "2. Fonts & external transfers",
        },
        body: {
          ro: "Toate fonturile (.woff2) și imaginile sunt găzduite local pe același domeniu. Site-ul nu efectuează cereri către Google Fonts sau alte CDN-uri externe de fonturi.",
          en: "All fonts (.woff2) and images are self-hosted on the same origin. This site makes zero requests to Google Fonts or external font CDNs.",
        },
      },
      {
        heading: {
          ro: "3. Stocare locală în browser",
          en: "3. Browser local storage",
        },
        body: {
          ro: "Coșul de cumpărături, tema (light/dark), limba și comenzile demo sunt păstrate exclusiv în browserul tău (localStorage: kova-cart-v1, kova-orders-v1, kova-locale-v1, kova-theme-v1). Le poți șterge oricând din setările browserului.",
          en: "Your shopping bag, theme (light/dark), language, and simulated orders are stored exclusively in your browser (localStorage: kova-cart-v1, kova-orders-v1, kova-locale-v1, kova-theme-v1). You can clear them anytime in browser settings.",
        },
      },
      {
        heading: {
          ro: "4. Drepturile tale GDPR",
          en: "4. Your GDPR rights",
        },
        body: {
          ro: "Ai dreptul la acces, rectificare, ștergere, restricționare și opoziție conform Regulamentului (UE) 2016/679. Întrucât datele demo nu părăsesc browserul tău, golirea localStorage șterge complet orice informație.",
          en: "Under Regulation (EU) 2016/679 you have the right to access, rectify, erase, restrict, and object to processing. Since demo data never leaves your browser, clearing localStorage removes it completely.",
        },
      },
    ],
  },
  cookies: {
    title: {
      ro: "Politica de Cookie-uri & Stocare Locală",
      en: "Cookies & Local Storage Policy",
    },
    updated: "2026-12-18",
    sections: [
      {
        heading: {
          ro: "1. Zero cookie-uri de tracking implicit",
          en: "1. Zero tracking cookies by default",
        },
        body: {
          ro: "Acest magazin demonstrativ nu setează cookie-uri de publicitate sau analytics. Orice script de analiză (opțional prin NEXT_PUBLIC_CLARITY_ID) este blocat din cod până la acordul explicit al utilizatorului, respectând Global Privacy Control (GPC) și Do Not Track.",
          en: "This demonstration storefront sets zero advertising or analytics cookies. Any optional analytics script (via NEXT_PUBLIC_CLARITY_ID) is blocked in code until explicit user opt-in, honoring Global Privacy Control (GPC) and Do Not Track.",
        },
      },
      {
        heading: {
          ro: "2. Mascarea câmpurilor sensibile",
          en: "2. Masking sensitive fields",
        },
        body: {
          ro: "Câmpurile cu date personale din checkout și blocul de adresă din footer poartă atributul data-clarity-mask='true' pentru a preveni capturarea PII în eventuale sesiuni de analiză.",
          en: "Personal data inputs inside checkout and the footer address block carry data-clarity-mask='true' to prevent PII capture in any future analytics replay.",
        },
      },
      {
        heading: {
          ro: "3. Chei localStorage utilizate strict funcțional",
          en: "3. Strictly functional localStorage keys",
        },
        body: {
          ro: "kova-cart-v1 (produsele și codul promo din coș), kova-locale-v1 (limba RO/EN), kova-theme-v1 (tema light/dark) și kova-orders-v1 (istoric local al comenzilor simulate).",
          en: "kova-cart-v1 (bag items & promo code), kova-locale-v1 (RO/EN language), kova-theme-v1 (light/dark theme), and kova-orders-v1 (local history of simulated demo orders).",
        },
      },
    ],
  },
  terms: {
    title: {
      ro: "Termeni și Condiții (T&C) — Proiect Demo",
      en: "Terms & Conditions — Demo Project",
    },
    updated: "2026-12-18",
    sections: [
      {
        heading: {
          ro: "1. Natură demonstrativă",
          en: "1. Demonstration nature",
        },
        body: {
          ro: "Acest site reprezintă un magazin D2C demonstrativ. Produsele, prețurile în RON, codurile promoționale (WELCOME10, DESK15) și procesul de checkout sunt simulate și nu constituie o ofertă comercială reală.",
          en: "This site is a demonstration D2C storefront. Products, RON prices, promo codes (WELCOME10, DESK15), and checkout are simulated and do not constitute a real commercial offer.",
        },
      },
      {
        heading: {
          ro: "2. Plăți unice — fără abonamente sau reînnoiri automate",
          en: "2. One-time purchases — no subscriptions or auto-renewal",
        },
        body: {
          ro: "Toate articolele prezentate sunt achiziții unice de hardware. Nu există plăți recurente, abonamente sau reînnoiri automate. Site-ul nu solicită și nu colectează date bancare.",
          en: "All listed instruments are one-time hardware purchases. There are no recurring payments, subscriptions, or automatic renewals. No card details are requested or collected.",
        },
      },
      {
        heading: {
          ro: "3. Soluționarea alternativă a litigiilor (ANPC SAL / SOL)",
          en: "3. Alternative dispute resolution (ANPC SAL / SOL)",
        },
        body: {
          ro: "Pentru comerțul online real din România și UE, consumatorii au acces la mecanismele ANPC — Soluționarea Alternativă a Litigiilor (anpc.ro/ce-este-sal) și informarea SOL (anpc.ro/ce-este-sol).",
          en: "For live Romanian and EU e-commerce, consumers have access to ANPC Alternative Dispute Resolution (anpc.ro/ce-este-sal) and SOL information (anpc.ro/ce-este-sol).",
        },
      },
    ],
  },
  accessibility: {
    title: {
      ro: "Declarație de Accesibilitate (EAA / WCAG 2.1 AA)",
      en: "Accessibility Statement (EAA / WCAG 2.1 AA)",
    },
    updated: "2026-12-18",
    sections: [
      {
        heading: {
          ro: "1. Conformitate și navigare cu tastatura",
          en: "1. Compliance & keyboard navigation",
        },
        body: {
          ro: "Interfața KOVA este proiectată pentru conformitate cu European Accessibility Act (EAA) și WCAG 2.1 nivel AA: HTML semantic, ordine logică a titlurilor, inele vizibile :focus-visible, focus-trap în modale/sertare și închidere pe Escape.",
          en: "The KOVA interface is designed toward European Accessibility Act (EAA) and WCAG 2.1 Level AA principles: semantic HTML, logical heading hierarchy, visible :focus-visible rings, focus trapping inside modals/drawers, and Escape dismissal.",
        },
      },
      {
        heading: {
          ro: "2. Contrast și preferințe de mișcare",
          en: "2. Contrast & reduced motion",
        },
        body: {
          ro: "Atât tema deschisă, cât și tema întunecată respectă rapoartele de contrast AA. Preferința sistemului prefers-reduced-motion dezactivează animațiile continue și oferă mod static complet funcțional pentru scena 3D.",
          en: "Both light and dark themes target WCAG AA contrast ratios. The system prefers-reduced-motion setting stops continuous animations and renders a complete static 3D frame.",
        },
      },
      {
        heading: {
          ro: "3. Alternative media și accesibilitate 3D",
          en: "3. Media alternatives & 3D accessibility",
        },
        body: {
          ro: "Canvas-ul WebGL are fallback static automat, controlul Hold-to-Actuate funcționează și din tastatură (Space / Enter), iar sunetul mecanic poate fi oprit dintr-un singur click.",
          en: "The WebGL canvas includes an automatic static image fallback, the Hold-to-Actuate control responds to Space/Enter keys, and synthesized switch audio can be muted in one click.",
        },
      },
    ],
  },
};

export function generateStaticParams() {
  return [
    { slug: "privacy" },
    { slug: "cookies" },
    { slug: "terms" },
    { slug: "accessibility" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = PAGES[slug];
  return { title: page ? page.title.en : "Legal" };
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) notFound();
  return <LegalClient page={page} />;
}
