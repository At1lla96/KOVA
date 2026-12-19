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
          ro: "4. Drepturile tale GDPR & Autoritatea de Supraveghere (ANSPDCP)",
          en: "4. Your GDPR rights & Supervisory Authority (ANSPDCP)",
        },
        body: {
          ro: "Înainte de a introduce date cu caracter personal (inclusiv adresa de e-mail) în formularul de checkout, vi se solicită în mod expres să acceptați prezenta Politică de Confidențialitate. Conform Regulamentului (UE) 2016/679 aveți dreptul la acces, rectificare, ștergere, restricționare, portabilitate și opoziție, precum și dreptul de a depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP — dataprotection.ro). Întrucât datele demo nu părăsesc browserul, golirea localStorage șterge complet orice informație.",
          en: "Before submitting personal data (including your email address) in the checkout form, you are expressly asked to accept this Privacy Notice. Under Regulation (EU) 2016/679 you have the right to access, rectify, erase, restrict, port, and object to processing, as well as the right to lodge a complaint with the Romanian Data Protection Authority (ANSPDCP — dataprotection.ro). Since demo data never leaves your browser, clearing localStorage removes it completely.",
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
      ro: "Termeni și Condiții (T&C) — KOVA Instruments",
      en: "Terms & Conditions — KOVA Instruments",
    },
    updated: "2026-12-19",
    sections: [
      {
        heading: {
          ro: "1. Obiectul și acceptarea termenilor de utilizare",
          en: "1. Scope and acceptance of terms of use",
        },
        body: {
          ro: "Accesul și utilizarea site-ului KOVA (denumit în continuare „Site”) se fac în termenii și condițiile de mai jos. Termenii și condițiile pot fi modificați în orice moment de către administratorul site-ului (KOVA Instruments S.R.L., denumit în continuare „Administrator”), fără notificarea prealabilă a persoanelor care îl utilizează („Utilizatori”). Utilizatorii au acces permanent la acești termeni pentru a-i consulta în orice moment. Accesând și navigând pe acest site, utilizatorii acceptă implicit termenii de utilizare. În cazul în care nu sunteți de acord cu termenii și condițiile impuse, trebuie să încetați accesarea acestui serviciu.",
          en: "Access to and use of the KOVA website (the “Site”) are subject to the terms and conditions below. The Site Administrator (KOVA Instruments S.R.L.) may amend these terms at any time without prior notice. Users have permanent access to these terms to consult them at any time. By accessing and browsing this Site, users implicitly accept these terms; if you do not agree, you must cease accessing this service.",
        },
      },
      {
        heading: {
          ro: "2. Natură demonstrativă, prețuri și plăți unice (Legea 365/2002)",
          en: "2. Demonstration nature, pricing & one-time purchases (Law 365/2002)",
        },
        body: {
          ro: "Acest site reprezintă un magazin D2C demonstrativ de portofoliu (KOVA Instruments S.R.L., CUI RO00000000, J35/0000/2026, capital social 200 RON — date provizorii). Produsele, prețurile afișate (cu TVA inclus, în scop demonstrativ), costurile de livrare, codurile promoționale (WELCOME10, DESK15) și procesul de checkout sunt simulate și nu constituie o ofertă comercială reală. Toate articolele prezentate sunt achiziții unice de hardware — nu există abonamente, plăți recurente sau reînnoiri automate și nu se solicită date bancare.",
          en: "This site is a portfolio demonstration D2C storefront (KOVA Instruments S.R.L., Tax ID RO00000000, J35/0000/2026, share capital 200 RON — demo placeholders). Products, displayed prices (VAT-inclusive for demo), shipping fees, promo codes (WELCOME10, DESK15), and checkout are simulated and do not constitute a real commercial offer. All listed items are one-time hardware purchases — no subscriptions, recurring charges, or card details are collected.",
        },
      },
      {
        heading: {
          ro: "3. Confidențialitate",
          en: "3. Privacy",
        },
        body: {
          ro: "Prin utilizarea Site-ului, luați cunoștință de Politica noastră de Confidențialitate (GDPR). Înainte de a ne oferi date cu caracter personal (inclusiv adresa de e-mail) prin intermediul formularelor Site-ului, vi se solicită în mod expres să acceptați această politică.",
          en: "By using the Site, you acknowledge our Privacy Notice (GDPR). Before providing personal data (including your email address) through any form on the Site, you are expressly asked to accept our Privacy Notice.",
        },
      },
      {
        heading: {
          ro: "4. Dreptul de retragere (14 zile — OUG 34/2014) și garanția legală (2 ani — OUG 140/2021)",
          en: "4. Right of withdrawal (14 days — GEO 34/2014) & legal warranty (2 years — GEO 140/2021)",
        },
        body: {
          ro: "Pentru comerțul la distanță din România și UE, consumatorii persoane fizice beneficiază de dreptul legal de retragere în termen de 14 zile calendaristice de la primirea produsului, fără invocarea unui motiv, cu rambursarea sumelor în cel mult 14 zile (costul direct al returului fiind în sarcina consumatorului, cu excepțiile prevăzute de art. 16 din OUG 34/2014 pentru bunuri personalizate). Produsele noi beneficiază de garanția legală de conformitate de 2 ani conform OUG 140/2021. (Notă: pe acest site demo nu se efectuează vânzări reale.)",
          en: "Under Romanian and EU distance-selling law, individual consumers have a 14-calendar-day right of withdrawal from physical receipt without giving a reason, with refunds issued within 14 days (direct return shipping borne by the consumer, subject to statutory exceptions for custom-made goods under Art. 16 GEO 34/2014). New goods carry a 2-year legal warranty of conformity under GEO 140/2021. (Note: no real sales take place on this demo site.)",
        },
      },
      {
        heading: {
          ro: "5. Limitarea răspunderii",
          en: "5. Limitation of liability",
        },
        body: {
          ro: "Administratorul nu va fi răspunzător pentru niciun fel de pagube directe, indirecte, accidentale sau speciale — incluzând, dar fără a se limita la, pierderi de profit, bunăvoință, posibilitate de folosire, date sau alte pierderi intangibile — rezultând din: (a) utilizarea sau imposibilitatea utilizării informațiilor site-ului; (b) acces neautorizat la, sau deteriorarea transmisiilor ori datelor utilizatorului; (c) declarații sau acțiuni ale oricărei terțe părți; (d) orice altă problemă legată de serviciile site-ului, în măsura permisă de lege. Dacă considerați că un material de pe site încalcă drepturi de autor sau alte drepturi, vă rugăm să ne semnalați situația la contact@kova-demo.invalid.",
          en: "To the fullest extent permitted by law, the Administrator shall not be liable for any direct, indirect, incidental, or special damages — including loss of profit, goodwill, use, data, or other intangible losses — resulting from: (a) use or inability to use the Site; (b) unauthorized access to or alteration of transmissions or data; (c) statements or conduct of any third party; or (d) any other matter relating to the Site. Any suspected copyright or rights infringement should be reported to contact@kova-demo.invalid.",
        },
      },
      {
        heading: {
          ro: "6. Reguli generale",
          en: "6. General rules",
        },
        body: {
          ro: "Administratorul declară că: va depune toate eforturile rezonabile pentru realizarea scopului site-ului; va depune toate eforturile tehnice și organizatorice pentru funcționarea în bune condiții și securitatea site-ului; pe măsura apariției unor situații noi de natură tehnică sau legislativă, poate modifica prezentele condiții și termeni de utilizare.",
          en: "The Administrator will make reasonable technical and organizational efforts to fulfill the Site’s purpose, maintain its security and proper operation, and update these Terms & Conditions whenever new technical or legal circumstances require.",
        },
      },
      {
        heading: {
          ro: "7. Obligațiile utilizatorilor și securitate",
          en: "7. User obligations and security",
        },
        body: {
          ro: "Utilizatorii se obligă: să nu publice, transmită sau distribuie informații dăunătoare, obscene, defăimătoare sau ilegale; să nu utilizeze site-ul într-un mod care încalcă drepturile altor site-uri sau terți; să nu obțină și să nu încerce să obțină acces neautorizat, indiferent de metodă (inclusiv scanare abuzivă, injectare de cod sau exploatare). Este interzisă utilizarea site-ului în scop publicitar sau comercial neautorizat. Utilizatorul este singurul responsabil pentru eventualele daune cauzate propriilor sisteme de calcul sau rețele ori pierderi de date rezultate din descărcarea de conținut. Ne rezervăm dreptul de a suspenda sau bloca accesul în cazul încălcării acestor termeni.",
          en: "Users agree not to publish, transmit, or distribute harmful, obscene, defamatory, or unlawful content; not to infringe third-party or other websites’ rights; and not to gain or attempt to gain unauthorized access by any method (including abusive scanning, injection, or exploitation). Unauthorized advertising or commercial solicitation is prohibited. Users remain solely responsible for any damage to their own systems or data loss resulting from downloading content. We reserve the right to suspend or terminate access upon breach of these terms.",
        },
      },
      {
        heading: {
          ro: "8. Disponibilitate și defecte",
          en: "8. Availability and defects",
        },
        body: {
          ro: "Site-ul poate să nu fie disponibil în permanență și poate conține erori tehnice. Acesta este furnizat pe principiul „așa cum este” („as is”) și „așa cum este disponibil” („as available”), fără garanții de orice fel, în măsura permisă de lege. Nu avem obligația de a actualiza informațiile de pe Site decât dacă legislația în vigoare prevede altfel, și ne rezervăm dreptul de a modifica, edita, șterge, suspenda sau întrerupe, temporar ori permanent, Site-ul sau conținutul acestuia.",
          en: "The Site may not always be available and may contain errors. It is provided on an “as is” and “as available” basis, without warranties of any kind to the extent permitted by law. We have no obligation to update Site content unless required by applicable law, and reserve the right to modify, edit, remove, suspend, or discontinue the Site or any part of it temporarily or permanently.",
        },
      },
      {
        heading: {
          ro: "9. Condiții de folosire a informațiilor și drepturi de autor (Copyright)",
          en: "9. Use of site content and copyright",
        },
        body: {
          ro: "Puteți vizualiza, prelua sau imprima informații de pe acest site exclusiv în scop personal, necomercial, cu condiția reproducerii tuturor adnotărilor privind drepturile de autor și de proprietate intelectuală. Nu aveți dreptul de a distribui, modifica, transmite, refolosi, republica sau utiliza conținutul site-ului (inclusiv text, imagini, modele 3D, sunet, video, cod) în scopuri publice sau comerciale fără permisiunea scrisă a Administratorului. Întregul conținut este protejat de drepturi de autor rezervate fără o altă notificare specială.",
          en: "You may view, download, or print content from this Site strictly for personal, non-commercial use, provided all copyright and proprietary notices are preserved. You may not distribute, modify, transmit, reuse, republish, or use any Site content (including text, images, 3D models, audio, video, or code) for public or commercial purposes without the Administrator’s written permission. All content is protected by copyright without further notice.",
        },
      },
      {
        heading: {
          ro: "10. Soluționarea alternativă a litigiilor (ANPC SAL & UE ADR)",
          en: "10. Alternative dispute resolution (ANPC SAL & EU ADR)",
        },
        body: {
          ro: "Pentru comerțul online real din România, consumatorii au acces la mecanismul oficial ANPC — Soluționarea Alternativă a Litigiilor (reclamatiisal.anpc.ro). Notă legală UE: platforma europeană ODR / SOL a fost închisă definitiv la 20 iulie 2025 prin Regulamentul (UE) 2024/3228; pentru litigii transfrontaliere din UE, consumatorii pot consulta lista organismelor ADR certificate pe portalul Comisiei Europene (consumer-redress.ec.europa.eu/dispute-resolution-bodies).",
          en: "For live Romanian e-commerce, consumers have access to the official ANPC Alternative Dispute Resolution portal (reclamatiisal.anpc.ro). EU legal note: the EU ODR / SOL platform was permanently discontinued on 20 July 2025 under Regulation (EU) 2024/3228; for cross-border EU disputes, consumers may consult certified ADR bodies via the European Commission Consumer Redress portal (consumer-redress.ec.europa.eu/dispute-resolution-bodies).",
        },
      },
      {
        heading: {
          ro: "11. Legislație aplicabilă",
          en: "11. Governing law",
        },
        body: {
          ro: "Drepturile și obligațiile părților impuse de prezentele Termeni și Condiții, precum și toate efectele juridice ce decurg din acestea, vor fi interpretate și guvernate de legea română în vigoare și de regulamentele Uniunii Europene aplicabile.",
          en: "The rights and obligations of the parties under these Terms & Conditions, together with all legal effects arising therefrom, are governed by and construed in accordance with Romanian law in force and applicable European Union regulations.",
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
