import type { Product } from "@/types/store";

export const PRODUCTS: Product[] = [
  {
    id: "kova-65",
    slug: "kova-65",
    name: "KOVA-65",
    shortName: "KOVA-65",
    category: "keyboards",
    basePrice: 1290,
    stock: "in_stock",
    featured: true,
    bestseller: true,
    popularity: 100,
    releasedAt: "2026-10-15",
    finishes: ["obsidian", "silver", "copper"],
    switchTypes: ["linear", "tactile", "silent"],
    tagline: {
      ro: "65% CNC 6063-T6 · Montaj gasket · Encoder alamă",
      en: "65% CNC 6063-T6 · Gasket mount · Brass encoder",
    },
    shortDescription: {
      ro: "Tastatura noastră de referință. Carcasă frezată dintr-un singur bloc de aluminiu 6063-T6 cu șanfren de 0,05 mm, encoder rotativ din alamă și PCB hot-swap silențios.",
      en: "Our flagship instrument. Unibody 6063-T6 aluminum chassis with 0.05 mm chamfers, knurled solid brass rotary encoder, and tuned gasket-mount acoustics.",
    },
    description: {
      ro: "Proiectată pentru birouri liniștite și sesiuni lungi de lucru. KOVA-65 combină un unghi ergonomic de 6,5° cu izolație Poron pe 6 puncte și o greutate interioară din alamă masivă care elimină rezonanța metalică. Fiecare componentă se dezasamblează cu o singură cheie Torx T6.",
      en: "Engineered for quiet desks and long working sessions. KOVA-65 pairs a 6.5° typing angle with 6-point Poron gasket isolation and a solid internal brass weight that removes hollow metallic ping. Every layer is serviceable with a single Torx T6 driver.",
    },
    images: [
      "/images/products/kova-65-obsidian.webp",
      "/images/products/kova-65-silver.webp",
      "/images/products/kova-65-copper.webp",
      "/images/editorial/cnc-craft.webp",
    ],
    badge: { ro: "Flagship", en: "Flagship" },
    variants: [
      {
        key: "finish",
        label: { ro: "Finisaj", en: "Finish" },
        options: [
          {
            id: "obsidian",
            label: { ro: "Obsidian Anodizat", en: "Obsidian Anodized" },
            priceDelta: 0,
            swatchHex: "#1C1B19",
            finishId: "obsidian",
            imageIndex: 0,
          },
          {
            id: "silver",
            label: { ro: "Argintiu Brut", en: "Raw Silver" },
            priceDelta: 0,
            swatchHex: "#C5C8CC",
            finishId: "silver",
            imageIndex: 1,
          },
          {
            id: "copper",
            label: { ro: "Cupru Oxidat", en: "Signal Copper" },
            priceDelta: 90,
            swatchHex: "#A84A24",
            finishId: "copper",
            imageIndex: 2,
          },
        ],
      },
      {
        key: "switch",
        label: { ro: "Switch-uri", en: "Switches" },
        options: [
          {
            id: "linear",
            label: { ro: "KOVA Linear 45g", en: "KOVA Linear 45g" },
            priceDelta: 0,
            switchId: "linear",
          },
          {
            id: "tactile",
            label: { ro: "KOVA Tactile 55g", en: "KOVA Tactile 55g" },
            priceDelta: 30,
            switchId: "tactile",
          },
          {
            id: "silent",
            label: { ro: "Silent Linear 42g", en: "Silent Linear 42g" },
            priceDelta: 45,
            switchId: "silent",
          },
        ],
      },
      {
        key: "build",
        label: { ro: "Configurație", en: "Build" },
        options: [
          {
            id: "prebuilt",
            label: { ro: "Asamblată complet", en: "Pre-built" },
            priceDelta: 0,
          },
          {
            id: "barebones",
            label: { ro: "Kit Barebones", en: "Barebones Kit" },
            priceDelta: -200,
          },
        ],
      },
    ],
    specs: [
      { label: { ro: "Layout", en: "Layout" }, value: { ro: "65% (67 taste + encoder)", en: "65% (67 keys + encoder)" } },
      { label: { ro: "Dimensiuni", en: "Dimensions" }, value: { ro: "316 × 114 × 31 mm", en: "316 × 114 × 31 mm" } },
      { label: { ro: "Greutate", en: "Weight" }, value: { ro: "1.480 g (cu greutate alamă)", en: "1,480 g (brass weight)" } },
      { label: { ro: "Carcasă", en: "Chassis" }, value: { ro: "Aluminiu CNC 6063-T6", en: "CNC 6063-T6 Aluminum" } },
      { label: { ro: "Unghi taste", en: "Typing angle" }, value: { ro: "6,5°", en: "6.5°" } },
      { label: { ro: "Conectivitate", en: "Connectivity" }, value: { ro: "USB-C / Bluetooth 5.3 / 2.4 GHz", en: "USB-C / Bluetooth 5.3 / 2.4 GHz" } },
      { label: { ro: "Firmware", en: "Firmware" }, value: { ro: "QMK / VIA open-source", en: "QMK / VIA open-source" } },
      { label: { ro: "Garanție", en: "Warranty" }, value: { ro: "24 luni service modular", en: "24 months modular warranty" } },
    ],
    recommendedSlugs: ["felt-desk-mat", "coiled-aviator-cable", "mono-pbt-keycaps"],
    boxIncludes: [
      { ro: "Tastatura KOVA-65", en: "KOVA-65 keyboard" },
      { ro: "Cablu împletit USB-C (1,5 m)", en: "Braided USB-C cable (1.5 m)" },
      { ro: "Cheie Torx T6 & extractor switch-uri", en: "Torx T6 driver & switch puller" },
      { ro: "4 garnish-uri Poron de rezervă", en: "4 spare Poron gasket strips" },
    ],
  },
  {
    id: "kova-75-pro",
    slug: "kova-75-pro",
    name: "KOVA-75 Pro",
    shortName: "KOVA-75 Pro",
    category: "keyboards",
    basePrice: 1490,
    stock: "low_stock",
    featured: true,
    bestseller: true,
    popularity: 92,
    releasedAt: "2026-11-02",
    finishes: ["silver", "obsidian"],
    switchTypes: ["linear", "tactile"],
    tagline: {
      ro: "75% cu rând F · Inserție alamă · Placă la alegere",
      en: "75% with F-row · Brass accent · Selectable plate",
    },
    shortDescription: {
      ro: "Versiune extinsă cu taste funcționale F1–F12 dedicate, profil redus și inserție laterală din alamă periată.",
      en: "Expanded layout with dedicated F1–F12 keys, low front lip, and brushed brass side accent strip.",
    },
    description: {
      ro: "Creată pentru programatori și arhitecți care au nevoie de rândul funcțional fără a sacrifica spațiul pentru mouse. Alege între flexul cald al plăcii din policarbonat sau precizia fermă a alamei sablate.",
      en: "Built for engineers and architects who need a dedicated function row without sacrificing mouse room. Choose between the cushioned flex of polycarbonate or crisp bottom-out of sandblasted brass.",
    },
    images: [
      "/images/products/kova-75-pro.webp",
      "/images/products/kova-65-silver.webp",
      "/images/editorial/cnc-craft.webp",
    ],
    badge: { ro: "Nou", en: "New" },
    variants: [
      {
        key: "finish",
        label: { ro: "Finisaj", en: "Finish" },
        options: [
          { id: "silver", label: { ro: "Argintiu Brut", en: "Raw Silver" }, priceDelta: 0, swatchHex: "#C5C8CC", finishId: "silver", imageIndex: 0 },
          { id: "obsidian", label: { ro: "Obsidian Anodizat", en: "Obsidian Anodized" }, priceDelta: 0, swatchHex: "#1C1B19", finishId: "obsidian", imageIndex: 1 },
        ],
      },
      {
        key: "switch",
        label: { ro: "Switch-uri", en: "Switches" },
        options: [
          { id: "linear", label: { ro: "KOVA Linear 45g", en: "KOVA Linear 45g" }, priceDelta: 0, switchId: "linear" },
          { id: "tactile", label: { ro: "KOVA Tactile 55g", en: "KOVA Tactile 55g" }, priceDelta: 30, switchId: "tactile" },
        ],
      },
      {
        key: "plate",
        label: { ro: "Placă internă", en: "Internal Plate" },
        options: [
          { id: "pc", label: { ro: "Policarbonat (Flex)", en: "Polycarbonate (Flex)" }, priceDelta: 0 },
          { id: "brass", label: { ro: "Alamă sablată", en: "Sandblasted Brass" }, priceDelta: 120 },
        ],
      },
    ],
    specs: [
      { label: { ro: "Layout", en: "Layout" }, value: { ro: "75% (81 taste + encoder)", en: "75% (81 keys + encoder)" } },
      { label: { ro: "Dimensiuni", en: "Dimensions" }, value: { ro: "326 × 138 × 32 mm", en: "326 × 138 × 32 mm" } },
      { label: { ro: "Greutate", en: "Weight" }, value: { ro: "1.720 g", en: "1,720 g" } },
      { label: { ro: "Carcasă", en: "Chassis" }, value: { ro: "Aluminiu CNC 6063-T6", en: "CNC 6063-T6 Aluminum" } },
      { label: { ro: "Conectivitate", en: "Connectivity" }, value: { ro: "USB-C / Bluetooth 5.3 / 2.4 GHz", en: "USB-C / Bluetooth 5.3 / 2.4 GHz" } },
      { label: { ro: "Firmware", en: "Firmware" }, value: { ro: "QMK / VIA", en: "QMK / VIA" } },
    ],
    recommendedSlugs: ["kova-num", "felt-desk-mat", "kova-dial"],
    boxIncludes: [
      { ro: "Tastatura KOVA-75 Pro", en: "KOVA-75 Pro keyboard" },
      { ro: "Cablu USB-C împletit", en: "Braided USB-C cable" },
      { ro: "Set scule de service", en: "Modular service toolkit" },
    ],
  },
  {
    id: "kova-num",
    slug: "kova-num",
    name: "KOVA-NUM 20",
    shortName: "KOVA-NUM 20",
    category: "keyboards",
    basePrice: 540,
    stock: "in_stock",
    featured: false,
    bestseller: false,
    popularity: 74,
    releasedAt: "2026-09-10",
    finishes: ["obsidian", "silver", "copper"],
    switchTypes: ["linear", "tactile"],
    tagline: {
      ro: "Numpad mecanic wireless · 20 taste programabile",
      en: "Wireless mechanical numpad · 20 programmable keys",
    },
    shortDescription: {
      ro: "Partenerul compact pentru KOVA-65. Poate funcționa ca numpad clasic sau macropad pentru Figma, Blender și DAW.",
      en: "The compact companion for KOVA-65. Works as a classic numpad or dedicated macropad for Figma, Blender, and DAWs.",
    },
    description: {
      ro: "Frezat cu același unghi de 6,5° și finisaj identic anodizat, KOVA-NUM 20 se aliniază perfect lângă tastatură în stânga sau dreapta. Baterie de 2.000 mAh cu până la 5 săptămâni autonomie.",
      en: "Machined at the exact same 6.5° slope and anodization finish, KOVA-NUM 20 aligns seamlessly on either side of your keyboard. 2,000 mAh battery delivers up to 5 weeks of use.",
    },
    images: [
      "/images/products/kova-num.webp",
      "/images/products/kova-65-obsidian.webp",
    ],
    variants: [
      {
        key: "finish",
        label: { ro: "Finisaj", en: "Finish" },
        options: [
          { id: "obsidian", label: { ro: "Obsidian", en: "Obsidian" }, priceDelta: 0, swatchHex: "#1C1B19", finishId: "obsidian" },
          { id: "silver", label: { ro: "Argintiu", en: "Raw Silver" }, priceDelta: 0, swatchHex: "#C5C8CC", finishId: "silver" },
          { id: "copper", label: { ro: "Cupru", en: "Signal Copper" }, priceDelta: 40, swatchHex: "#A84A24", finishId: "copper" },
        ],
      },
      {
        key: "switch",
        label: { ro: "Switch-uri", en: "Switches" },
        options: [
          { id: "linear", label: { ro: "Linear 45g", en: "Linear 45g" }, priceDelta: 0, switchId: "linear" },
          { id: "tactile", label: { ro: "Tactile 55g", en: "Tactile 55g" }, priceDelta: 15, switchId: "tactile" },
        ],
      },
    ],
    specs: [
      { label: { ro: "Taste", en: "Keys" }, value: { ro: "20 hot-swap QMK/VIA", en: "20 hot-swap QMK/VIA" } },
      { label: { ro: "Dimensiuni", en: "Dimensions" }, value: { ro: "92 × 114 × 31 mm", en: "92 × 114 × 31 mm" } },
      { label: { ro: "Greutate", en: "Weight" }, value: { ro: "520 g", en: "520 g" } },
      { label: { ro: "Baterie", en: "Battery" }, value: { ro: "2.000 mAh", en: "2,000 mAh" } },
    ],
    recommendedSlugs: ["kova-65", "kova-dial"],
    boxIncludes: [
      { ro: "Numpad KOVA-NUM 20", en: "KOVA-NUM 20 numpad" },
      { ro: "Cablu USB-C scurt", en: "Short USB-C cable" },
    ],
  },
  {
    id: "kova-dial",
    slug: "kova-dial",
    name: "KOVA-DIAL CNC",
    shortName: "KOVA-DIAL",
    category: "desk-instruments",
    basePrice: 390,
    stock: "in_stock",
    featured: true,
    bestseller: true,
    popularity: 89,
    releasedAt: "2026-10-28",
    finishes: ["obsidian", "silver"],
    switchTypes: ["none"],
    tagline: {
      ro: "Controler rotativ greu din alamă & aluminiu",
      en: "Weighted brass & aluminum rotary controller",
    },
    shortDescription: {
      ro: "Ruler digital de 440 g pentru volum, timeline video, zoom în CAD și dimming de lampă. Bază antiderapantă din silicon.",
      en: "A 440 g desk controller for volume, video timelines, CAD zoom, and studio lighting. Non-slip silicone base.",
    },
    description: {
      ro: "Strunjit dintr-un cilindru plin de alamă cu zimțaj fin tip diamant pentru priză precisă cu un singur deget. Suportă apăsare, dublu-click și rotație în trepte discrete sau cursă complet fluidă.",
      en: "Turned from a solid brass cylinder with fine diamond knurling for single-finger control. Supports press, double-tap, and either tactile stepped detents or smooth frictionless rotation.",
    },
    images: [
      "/images/products/kova-dial.webp",
      "/images/editorial/cnc-craft.webp",
    ],
    variants: [
      {
        key: "finish",
        label: { ro: "Finisaj", en: "Finish" },
        options: [
          { id: "obsidian", label: { ro: "Obsidian + Alamă", en: "Obsidian + Brass" }, priceDelta: 0, swatchHex: "#1C1B19", finishId: "obsidian" },
          { id: "silver", label: { ro: "Argintiu + Oțel", en: "Silver + Steel" }, priceDelta: 0, swatchHex: "#C5C8CC", finishId: "silver" },
        ],
      },
      {
        key: "detent",
        label: { ro: "Mecanism", en: "Mechanism" },
        options: [
          { id: "stepped", label: { ro: "Cu trepte tactile (24/tur)", en: "Stepped tactile (24/rev)" }, priceDelta: 0 },
          { id: "smooth", label: { ro: "Fluid fără trepte", en: "Smooth stepless" }, priceDelta: 30 },
        ],
      },
    ],
    specs: [
      { label: { ro: "Diametru", en: "Diameter" }, value: { ro: "58 mm", en: "58 mm" } },
      { label: { ro: "Greutate", en: "Weight" }, value: { ro: "440 g", en: "440 g" } },
      { label: { ro: "Material", en: "Material" }, value: { ro: "Aluminiu 6063 + Alamă C360", en: "6063 Aluminum + C360 Brass" } },
      { label: { ro: "Conectivitate", en: "Connectivity" }, value: { ro: "Bluetooth 5.3 / USB-C", en: "Bluetooth 5.3 / USB-C" } },
    ],
    recommendedSlugs: ["kova-65", "felt-desk-mat"],
    boxIncludes: [
      { ro: "KOVA-DIAL CNC", en: "KOVA-DIAL CNC" },
      { ro: "Cablu USB-C 1,2 m", en: "1.2 m USB-C cable" },
    ],
  },
  {
    id: "linear-45-pack",
    slug: "linear-45-pack",
    name: "KOVA Linear 45g",
    shortName: "Linear 45g",
    category: "switches-keycaps",
    basePrice: 185,
    stock: "in_stock",
    featured: false,
    bestseller: false,
    popularity: 81,
    releasedAt: "2026-08-18",
    finishes: ["graphite"],
    switchTypes: ["linear"],
    tagline: {
      ro: "Cursă lină · Lubrifiate din fabrică · Arc 20 mm",
      en: "Smooth travel · Factory lubed · 20 mm spring",
    },
    shortDescription: {
      ro: "Switch-uri liniare cu carcasă din policarbonat fumuriu și stem POM. Sunet profund, controlat, fără zgârieturi.",
      en: "Linear switches with smoked polycarbonate housings and POM stems. Deep, controlled acoustic signature straight out of the box.",
    },
    description: {
      ro: "Calibrate pentru viteză și oboseală minimă. Arcul progresiv de 20 mm din oțel inoxidabil oferă revenire rapidă și un echilibru ideal la 45 g forță de acționare.",
      en: "Tuned for speed and low fatigue. A 20 mm stainless steel spring delivers snappy return and balanced 45 g actuation force across millions of presses.",
    },
    images: ["/images/products/switches-linear.webp"],
    variants: [
      {
        key: "pack",
        label: { ro: "Pachet", en: "Pack Size" },
        options: [
          { id: "70", label: { ro: "70 bucăți (65%)", en: "70 switches (65%)" }, priceDelta: 0 },
          { id: "110", label: { ro: "110 bucăți (Full/75%)", en: "110 switches (Full/75%)" }, priceDelta: 95 },
        ],
      },
    ],
    specs: [
      { label: { ro: "Tip", en: "Type" }, value: { ro: "Linear 5-pin", en: "Linear 5-pin" } },
      { label: { ro: "Forță acționare", en: "Actuation" }, value: { ro: "45 g ± 3 g", en: "45 g ± 3 g" } },
      { label: { ro: "Cursă totală", en: "Total travel" }, value: { ro: "3,8 mm", en: "3.8 mm" } },
      { label: { ro: "Lubrifiere", en: "Lubing" }, value: { ro: "Krytox 205g0 din fabrică", en: "Factory lubed Krytox 205g0" } },
    ],
    recommendedSlugs: ["kova-65", "mono-pbt-keycaps"],
    boxIncludes: [
      { ro: "Cutie reciclabilă organizată", en: "Recyclable tray packaging" },
      { ro: "70 sau 110 switch-uri KOVA Linear", en: "70 or 110 KOVA Linear switches" },
    ],
  },
  {
    id: "tactile-55-pack",
    slug: "tactile-55-pack",
    name: "KOVA Tactile 55g",
    shortName: "Tactile 55g",
    category: "switches-keycaps",
    basePrice: 195,
    stock: "in_stock",
    featured: false,
    bestseller: false,
    popularity: 72,
    releasedAt: "2026-08-18",
    finishes: ["copper"],
    switchTypes: ["tactile"],
    tagline: {
      ro: "Feedback tactil clar · Carcasă nailon + PC",
      en: "Defined tactile bump · Nylon + PC housing",
    },
    shortDescription: {
      ro: "Pentru cei care vor confirmare fizică clară la fiecare caracter tastat, fără zgomotul ascuțit al unui switch clicky.",
      en: "Built for writers and coders who want unmistakable physical feedback on every press without harsh clicky noise.",
    },
    description: {
      ro: "Pragul tactil începe chiar din vârful cursei, conferind ritm și precizie la tastare rapidă. Carcasa inferioară din nailon atenuează frecvențele înalte.",
      en: "The rounded tactile bump begins right at the top of the keystroke, improving typing rhythm and accuracy. The nylon bottom housing softens high-pitched harshness.",
    },
    images: ["/images/products/switches-linear.webp"],
    variants: [
      {
        key: "pack",
        label: { ro: "Pachet", en: "Pack Size" },
        options: [
          { id: "70", label: { ro: "70 bucăți (65%)", en: "70 switches (65%)" }, priceDelta: 0 },
          { id: "110", label: { ro: "110 bucăți (Full/75%)", en: "110 switches (Full/75%)" }, priceDelta: 95 },
        ],
      },
    ],
    specs: [
      { label: { ro: "Tip", en: "Type" }, value: { ro: "Tactile 5-pin", en: "Tactile 5-pin" } },
      { label: { ro: "Forță acționare", en: "Actuation" }, value: { ro: "55 g ± 4 g", en: "55 g ± 4 g" } },
      { label: { ro: "Cursă totală", en: "Total travel" }, value: { ro: "3,9 mm", en: "3.9 mm" } },
      { label: { ro: "Durată viață", en: "Lifespan" }, value: { ro: "80M apăsări", en: "80M actuations" } },
    ],
    recommendedSlugs: ["kova-65", "kova-75-pro"],
    boxIncludes: [
      { ro: "Cutie reciclabilă organizată", en: "Recyclable tray packaging" },
      { ro: "70 sau 110 switch-uri KOVA Tactile", en: "70 or 110 KOVA Tactile switches" },
    ],
  },
  {
    id: "mono-pbt-keycaps",
    slug: "mono-pbt-keycaps",
    name: "Mono-01 PBT Keycap Set",
    shortName: "Mono-01 PBT",
    category: "switches-keycaps",
    basePrice: 320,
    stock: "in_stock",
    featured: false,
    bestseller: false,
    popularity: 84,
    releasedAt: "2026-09-24",
    finishes: ["graphite", "stone", "copper"],
    switchTypes: ["none"],
    tagline: {
      ro: "Profil Cherry · PBT mat gros 1,6 mm",
      en: "Cherry profile · 1.6 mm thick matte PBT",
    },
    shortDescription: {
      ro: "Set complet de 138 taste din PBT cu textură fină, rezistente la luciu, plus o tastă ESC accent teracotă.",
      en: "Complete 138-key thick PBT set with subtle micro-grain finish that resists shine, plus a burnt-terracotta ESC accent.",
    },
    description: {
      ro: "Compatibile cu layout-uri 60%, 65%, 75%, TKL și full-size (ANSI și ISO). Grosimea de 1,6 mm coboară frecvența acustică a tastelor și oferă o senzație solidă sub degete.",
      en: "Compatible with 60%, 65%, 75%, TKL, and full-size layouts (ANSI and ISO). Thick 1.6 mm walls deepen keystroke sound and lend a crisp, dry tactile grip.",
    },
    images: ["/images/products/keycaps-mono.webp"],
    variants: [
      {
        key: "finish",
        label: { ro: "Paletă", en: "Colorway" },
        options: [
          { id: "graphite", label: { ro: "Grafit + Teracotă", en: "Graphite + Signal" }, priceDelta: 0, swatchHex: "#36383A", finishId: "graphite" },
          { id: "stone", label: { ro: "Mineral + Grafit", en: "Mineral + Graphite" }, priceDelta: 0, swatchHex: "#DCD7CE", finishId: "stone" },
        ],
      },
    ],
    specs: [
      { label: { ro: "Profil", en: "Profile" }, value: { ro: "Cherry", en: "Cherry" } },
      { label: { ro: "Material", en: "Material" }, value: { ro: "PBT mat 1,6 mm", en: "1.6 mm matte PBT" } },
      { label: { ro: "Număr taste", en: "Key count" }, value: { ro: "138 (ANSI / ISO)", en: "138 (ANSI / ISO)" } },
    ],
    recommendedSlugs: ["kova-65", "linear-45-pack"],
    boxIncludes: [
      { ro: "138 taste în 3 tăvi sortate", en: "138 keycaps in 3 sorted trays" },
      { ro: "Extractor sârmă din oțel", en: "Wire keycap puller" },
    ],
  },
  {
    id: "felt-desk-mat",
    slug: "felt-desk-mat",
    name: "Merino Desk Mat",
    shortName: "Merino Mat",
    category: "desk-instruments",
    basePrice: 240,
    stock: "in_stock",
    featured: false,
    bestseller: true,
    popularity: 88,
    releasedAt: "2026-07-05",
    finishes: ["graphite", "stone"],
    switchTypes: ["none"],
    tagline: {
      ro: "Fetru natural lână merinos 4 mm · Decupaj laser",
      en: "4 mm natural merino wool felt · Laser cut",
    },
    shortDescription: {
      ro: "Îmbunătățește acustica biroului și definește clar spațiul de lucru. Bază antiderapantă din cauciuc natural.",
      en: "Softens desk acoustics and anchors your hardware setup. Backed with natural anti-slip rubber.",
    },
    description: {
      ro: "Țesut din lână merinos germană de 4 mm grosime, cu margini tăiate curat care nu se destramă. Atenuează vibrațiile tastaturii mecanice și păstrează biroul cald la atingere.",
      en: "Milled from 4 mm dense merino wool felt with sharp die-cut edges that won’t fray. Dampens mechanical keyboard vibration while keeping your wrists warm.",
    },
    images: ["/images/products/desk-mat-merino.webp"],
    variants: [
      {
        key: "finish",
        label: { ro: "Culoare", en: "Color" },
        options: [
          { id: "graphite", label: { ro: "Antracit", en: "Charcoal" }, priceDelta: 0, swatchHex: "#2E2E2C", finishId: "graphite" },
          { id: "stone", label: { ro: "Piatră caldă", en: "Warm Stone" }, priceDelta: 0, swatchHex: "#C9C4BA", finishId: "stone" },
        ],
      },
      {
        key: "size",
        label: { ro: "Dimensiune", en: "Size" },
        options: [
          { id: "m", label: { ro: "Medium (700 × 300 mm)", en: "Medium (700 × 300 mm)" }, priceDelta: 0 },
          { id: "l", label: { ro: "Large (900 × 400 mm)", en: "Large (900 × 400 mm)" }, priceDelta: 50 },
        ],
      },
    ],
    specs: [
      { label: { ro: "Grosime", en: "Thickness" }, value: { ro: "4 mm", en: "4 mm" } },
      { label: { ro: "Material", en: "Material" }, value: { ro: "Lână merinos 100%", en: "100% merino wool felt" } },
      { label: { ro: "Bază", en: "Backing" }, value: { ro: "Micro-cauciuc antiderapant", en: "Anti-slip natural rubber" } },
    ],
    recommendedSlugs: ["kova-65", "coiled-aviator-cable"],
    boxIncludes: [
      { ro: "Merino Desk Mat rulat în tub carton", en: "Merino Desk Mat in kraft tube" },
    ],
  },
  {
    id: "coiled-aviator-cable",
    slug: "coiled-aviator-cable",
    name: "CNC Aviator Cable",
    shortName: "Aviator Cable",
    category: "desk-instruments",
    basePrice: 210,
    stock: "in_stock",
    featured: false,
    bestseller: false,
    popularity: 77,
    releasedAt: "2026-08-30",
    finishes: ["obsidian", "silver", "copper"],
    switchTypes: ["none"],
    tagline: {
      ro: "Conector CNC detașabil · Paracord dublu împletit",
      en: "Machined detachable connector · Double-sleeved paracord",
    },
    shortDescription: {
      ro: "Cablu USB-C spiralat cu retenție fermă a spirelor și conector rapid din oțel inoxidabil.",
      en: "Coiled USB-C cable engineered to hold crisp coil geometry with a quick-release stainless aviator coupling.",
    },
    description: {
      ro: "Ideal pentru a schimba rapid tastaturile pe același birou fără a mai umbla sub masă. Suportă încărcare rapidă și transfer stabil de date USB 2.0 fără întreruperi.",
      en: "Built for switching boards on the same desk without reaching behind the monitor. Reliable shielded data transfer and crisp visual alignment across your desk mat.",
    },
    images: ["/images/products/aviator-cable.webp"],
    variants: [
      {
        key: "finish",
        label: { ro: "Finisaj", en: "Finish" },
        options: [
          { id: "obsidian", label: { ro: "Obsidian Negru", en: "Obsidian Black" }, priceDelta: 0, swatchHex: "#1C1B19", finishId: "obsidian" },
          { id: "silver", label: { ro: "Oțel Argintiu", en: "Silver Mesh" }, priceDelta: 0, swatchHex: "#BFC3C7", finishId: "silver" },
          { id: "copper", label: { ro: "Cupru Împletit", en: "Copper Weave" }, priceDelta: 20, swatchHex: "#A84A24", finishId: "copper" },
        ],
      },
    ],
    specs: [
      { label: { ro: "Lungime totală", en: "Total length" }, value: { ro: "1,5 m (18 cm spirală)", en: "1.5 m (18 cm coil)" } },
      { label: { ro: "Conector", en: "Connector" }, value: { ro: "USB-C → GX16 → USB-A", en: "USB-C → GX16 → USB-A" } },
      { label: { ro: "Înveliș", en: "Sleeving" }, value: { ro: "Paracord 550 + Techflex", en: "550 paracord + Techflex" } },
    ],
    recommendedSlugs: ["kova-65", "felt-desk-mat"],
    boxIncludes: [
      { ro: "Cablu spiralat CNC Aviator", en: "CNC Aviator coiled cable" },
      { ro: "Bandă velcro organizatoare", en: "Minimal cable tie" },
    ],
  },
  {
    id: "architect-desk-bundle",
    slug: "architect-desk-bundle",
    name: "The Architect Set",
    shortName: "Architect Set",
    category: "bundles",
    basePrice: 1690,
    compareAtPrice: 1840,
    stock: "in_stock",
    featured: true,
    bestseller: false,
    popularity: 95,
    releasedAt: "2026-11-12",
    finishes: ["obsidian", "silver"],
    switchTypes: ["linear", "tactile"],
    tagline: {
      ro: "KOVA-65 + Merino Desk Mat + Aviator Cable · Economisești 150 lei",
      en: "KOVA-65 + Merino Desk Mat + Aviator Cable · Save 150 RON",
    },
    shortDescription: {
      ro: "Setul complet pentru un birou coerent din prima zi. Calibrat cromatic și acustic ca un singur sistem.",
      en: "The complete desk foundation from day one. Color-matched and acoustically tuned as a single system.",
    },
    description: {
      ro: "Am combinat cele trei piese esențiale KOVA cu o reducere directă de 150 lei. Tastatura KOVA-65 se așază pe fetrul merinos de 4 mm și se conectează prin cablul spiralat cu cuplaj CNC din oțel.",
      en: "Our three essential KOVA instruments bundled with a direct 150 RON savings. The KOVA-65 rests on 4 mm merino felt and pairs with the machined stainless aviator cable.",
    },
    images: [
      "/images/products/architect-bundle.webp",
      "/images/products/kova-65-obsidian.webp",
      "/images/products/desk-mat-merino.webp",
    ],
    badge: { ro: "Economie 150 lei", en: "Save 150 RON" },
    variants: [
      {
        key: "finish",
        label: { ro: "Finisaj set", en: "Set Finish" },
        options: [
          { id: "obsidian", label: { ro: "Obsidian Anodizat", en: "Obsidian Anodized" }, priceDelta: 0, swatchHex: "#1C1B19", finishId: "obsidian" },
          { id: "silver", label: { ro: "Argintiu Brut", en: "Raw Silver" }, priceDelta: 0, swatchHex: "#C5C8CC", finishId: "silver" },
        ],
      },
      {
        key: "switch",
        label: { ro: "Switch-uri", en: "Switches" },
        options: [
          { id: "linear", label: { ro: "KOVA Linear 45g", en: "KOVA Linear 45g" }, priceDelta: 0, switchId: "linear" },
          { id: "tactile", label: { ro: "KOVA Tactile 55g", en: "KOVA Tactile 55g" }, priceDelta: 30, switchId: "tactile" },
        ],
      },
    ],
    specs: [
      { label: { ro: "Include", en: "Includes" }, value: { ro: "KOVA-65 + Mat (M) + Cablu", en: "KOVA-65 + Mat (M) + Cable" } },
      { label: { ro: "Economie", en: "Savings" }, value: { ro: "150 lei față de achiziție separată", en: "150 RON vs separate items" } },
      { label: { ro: "Livrare", en: "Shipping" }, value: { ro: "Gratuită inclusă", en: "Free express included" } },
    ],
    recommendedSlugs: ["kova-dial", "kova-num"],
    boxIncludes: [
      { ro: "KOVA-65 asamblată", en: "Assembled KOVA-65 keyboard" },
      { ro: "Merino Desk Mat (700 × 300 mm)", en: "Merino Desk Mat (700 × 300 mm)" },
      { ro: "CNC Aviator Cable (1,5 m)", en: "CNC Aviator Cable (1.5 m)" },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured);
}

export function getBestsellerProducts(): Product[] {
  return PRODUCTS.filter((p) => p.bestseller).slice(0, 4);
}
