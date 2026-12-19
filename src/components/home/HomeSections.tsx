"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, Star, Volume2 } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { getBestsellerProducts } from "@/data/products";
import { DEMO_REVIEWS } from "@/data/reviews";
import { useLocale } from "@/context/LocaleContext";
import { validateEmail } from "@/lib/validation";
import { assetPath } from "@/lib/assets";
import { mechAudio, type SwitchSoundProfile } from "@/three/audio";
import { ProductCard } from "@/components/products/ProductCard";

const ACOUSTIC_PROFILES: {
  id: SwitchSoundProfile;
  name: string;
  force: string;
  travel: string;
  descRo: string;
  descEn: string;
  freqLabel: string;
  barPct: number;
}[] = [
  {
    id: "linear",
    name: "KOVA Linear 45g",
    force: "45 g",
    travel: "3.8 mm",
    freqLabel: "190 Hz · Warm Thock",
    descRo: "Cursă perfect continuă, fără prag. Ideală pentru programare rapidă și sesiuni lungi.",
    descEn: "Uninterrupted smooth travel. Tuned for fast coding and long writing sessions.",
    barPct: 68,
  },
  {
    id: "tactile",
    name: "KOVA Tactile 55g",
    force: "55 g",
    travel: "3.9 mm",
    freqLabel: "245 Hz · Crisp Pop",
    descRo: "Prag tactil clar în partea superioară a cursei pentru confirmare precisă la fiecare tastă.",
    descEn: "Defined top-of-stroke bump delivering unmistakable rhythm and typing accuracy.",
    barPct: 86,
  },
  {
    id: "silent",
    name: "Silent Linear 42g",
    force: "42 g",
    travel: "3.6 mm",
    freqLabel: "135 Hz · Damped Whisper",
    descRo: "Amortizare interioară din silicon pentru birouri open-space și apeluri video fără ecou.",
    descEn: "Internal silicone dampeners built for shared studios and quiet late-night focus.",
    barPct: 36,
  },
];

export function HomeSections() {
  const { locale, t } = useLocale();
  const bestsellers = getBestsellerProducts();

  const [activeSwitch, setActiveSwitch] = useState<SwitchSoundProfile>("linear");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handlePlaySwitch = (id: SwitchSoundProfile) => {
    setActiveSwitch(id);
    mechAudio.unlock();
    mechAudio.playKeystroke(id);
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateEmail(email, locale);
    if (err) {
      setEmailError(err);
      return;
    }
    setEmailError(null);
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="bg-[#FAFAFA]">
      {/* Featured Collections */}
      <section
        id="collections"
        className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-24"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#141311] sm:text-4xl">
              {t.home.collectionsTitle}
            </h2>
            <p className="mt-2 text-sm text-[#57534E]">
              {t.home.collectionsSub}
            </p>
          </div>
          <Link
            href="/shop"
            className="btn-tactile inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.08em] text-[#141311] uppercase hover:text-[#A63A14]"
          >
            <span>{t.home.viewAll}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((col) => (
            <Link
              key={col.slug}
              href={`/shop?category=${col.slug}`}
              className="group flex flex-col"
            >
              <div className="studio-frame relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#ECEAE4]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(col.image)}
                  alt={col.name[locale]}
                  width={1152}
                  height={864}
                  loading="eager"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#141311] group-hover:underline">
                  {col.name[locale]}
                </h3>
                <span className="font-mono text-[11px] text-[#78716C]">
                  {col.countLabel[locale]}
                </span>
              </div>
              <p className="text-pretty mt-1 text-xs leading-relaxed text-[#57534E]">
                {col.description[locale]}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="border-y border-black/8 bg-[#F4F2EE]">
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
          <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#141311] sm:text-4xl">
                {t.home.bestsellersTitle}
              </h2>
              <p className="mt-2 text-sm text-[#57534E]">
                {t.home.bestsellersSub}
              </p>
            </div>
            <Link
              href="/shop?sort=popular"
              className="btn-tactile inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.08em] text-[#141311] uppercase hover:text-[#A63A14]"
            >
              <span>{t.home.viewAll}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {bestsellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story Split */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="studio-frame relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#ECEAE4] lg:col-span-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath("/images/editorial/cnc-craft.webp")}
              alt="KOVA CNC aluminum block and machined brass rotary dial"
              width={1344}
              height={756}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#A63A14] uppercase">
              {t.home.storyEyebrow}
            </p>
            <h2 className="text-balance mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#141311] sm:text-4xl">
              {t.home.storyTitle}
            </h2>
            <p className="text-pretty mt-5 text-[15px] leading-relaxed text-[#57534E]">
              {t.home.storyBody}
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-black/10 py-5">
              <div>
                <dt className="font-mono text-[10px] tracking-[0.1em] text-[#78716C] uppercase">
                  Toleranță
                </dt>
                <dd className="tabular-nums mt-1 font-display text-xl font-semibold text-[#141311]">
                  ±0.05 mm
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.1em] text-[#78716C] uppercase">
                  Aliaj
                </dt>
                <dd className="tabular-nums mt-1 font-display text-xl font-semibold text-[#141311]">
                  6063-T6
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.1em] text-[#78716C] uppercase">
                  Garanție
                </dt>
                <dd className="tabular-nums mt-1 font-display text-xl font-semibold text-[#141311]">
                  24 luni
                </dd>
              </div>
            </dl>

            <Link
              href="/story"
              className="btn-tactile mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-[#141311] px-6 text-sm font-medium text-[#FAFAFA] hover:bg-[#2A2825]"
            >
              <span>{t.home.storyCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Acoustic Switch Guide */}
      <section className="border-y border-black/8 bg-[#F4F2EE]">
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#141311] sm:text-4xl">
              {t.home.acousticTitle}
            </h2>
            <p className="mt-2 text-sm text-[#57534E]">{t.home.acousticSub}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {ACOUSTIC_PROFILES.map((prof) => {
              const selected = activeSwitch === prof.id;
              return (
                <button
                  key={prof.id}
                  type="button"
                  onClick={() => handlePlaySwitch(prof.id)}
                  className={`btn-tactile flex flex-col rounded-2xl border p-6 text-left ${
                    selected
                      ? "border-[#141311] bg-[#141311] text-[#FAFAFA]"
                      : "border-black/10 bg-white text-[#141311] hover:border-black/30"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-display text-lg font-semibold">
                      {prof.name}
                    </span>
                    <Volume2
                      className={`h-4 w-4 ${
                        selected ? "text-[#C84B1F]" : "text-[#78716C]"
                      }`}
                    />
                  </div>
                  <p
                    className={`mt-2 font-mono text-[11px] uppercase tracking-[0.08em] ${
                      selected ? "text-[#C84B1F]" : "text-[#A63A14]"
                    }`}
                  >
                    {prof.freqLabel}
                  </p>
                  <p
                    className={`text-pretty mt-3 text-sm leading-relaxed ${
                      selected ? "opacity-80" : "text-[#57534E]"
                    }`}
                  >
                    {locale === "ro" ? prof.descRo : prof.descEn}
                  </p>

                  <div className="mt-6 w-full space-y-2 border-t border-current/12 pt-4">
                    <div className="flex justify-between font-mono text-xs tabular-nums">
                      <span>{prof.force}</span>
                      <span>{prof.travel}</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-current/15">
                      <div
                        className="h-full rounded-full bg-[#C84B1F] transition-transform duration-300"
                        style={{
                          width: `${prof.barPct}%`,
                        }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Social Proof (Explicit Demo Reviews) */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-24">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-black/10 pb-6">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#141311] sm:text-4xl">
            {t.home.reviewsTitle}
          </h2>
          <span className="rounded-full border border-black/12 bg-[#F4F2EE] px-3 py-1 font-mono text-[10px] tracking-[0.1em] text-[#57534E] uppercase">
            {t.home.reviewsDemoNote}
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {DEMO_REVIEWS.map((r) => (
            <blockquote
              key={r.id}
              className="flex flex-col justify-between rounded-2xl border border-black/8 bg-white p-6"
            >
              <div>
                <div className="flex gap-1 text-[#C84B1F]">
                  {Array.from({ length: r.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-pretty mt-4 text-sm leading-relaxed text-[#141311]">
                  &ldquo;{r.quote[locale]}&rdquo;
                </p>
              </div>
              <div className="mt-6 border-t border-black/8 pt-4">
                <p className="text-sm font-semibold text-[#141311]">
                  {r.author}
                </p>
                <p className="text-xs text-[#57534E]">{r.role[locale]}</p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.08em] text-[#78716C] uppercase">
                  {r.productName} · {r.date}
                </p>
              </div>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="border-t border-black/8 bg-[#F4F2EE]">
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-black/10 bg-white p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#141311] sm:text-3xl">
                {t.home.newsletterTitle}
              </h2>
              <p className="text-pretty mt-2 text-sm text-[#57534E]">
                {t.home.newsletterSub}
              </p>
            </div>

            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="flex items-center gap-3 rounded-xl border border-[#166534]/20 bg-[#F0FDF4] p-4 text-sm font-medium text-[#166534]">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>{t.home.newsletterSuccess}</span>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletter}
                  noValidate
                  className="flex flex-col gap-3 sm:flex-row"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    placeholder={t.home.newsletterPlaceholder}
                    aria-label="Email"
                    aria-invalid={Boolean(emailError)}
                    className="h-12 flex-1 rounded-full border border-black/15 bg-[#FAFAFA] px-5 text-sm text-[#141311] placeholder:text-[#78716C] focus:border-[#141311] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="btn-tactile h-12 rounded-full bg-[#141311] px-7 text-sm font-medium text-[#FAFAFA] hover:bg-[#2A2825]"
                  >
                    {t.home.newsletterCta}
                  </button>
                </form>
              )}
              {emailError && (
                <p className="mt-2 pl-4 text-xs font-medium text-[#B91C1C]">
                  {emailError}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
