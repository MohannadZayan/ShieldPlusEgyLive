import { notFound } from "next/navigation";

import { AppointmentForm } from "@/components/AppointmentForm";
import { ClosingCta } from "@/components/ClosingCta";
import { ShieldIcon, SunIcon } from "@/components/Icons";
import { MediaTile } from "@/components/MediaTile";
import { Reveal } from "@/components/Reveal";
import {
  FeaturePill,
  Note,
  PageHeader,
  Section,
  SpecRow,
  WhatsAppButton,
} from "@/components/ui";
import { BUSINESS, type Locale } from "@/lib/business";
import { formatPrice, formatWarranty, THERMAL, WINDOW_TINT } from "@/lib/catalog";
import { getDict, isLocale } from "@/lib/i18n";
import { localeParams, pageMetadata } from "@/lib/seo";
import { waInterest } from "@/lib/whatsapp";

export const generateStaticParams = localeParams;

const COPY = {
  en: {
    title: "Window Tint — Eagle CM8060+ & Shield Pro 10-Year",
    description:
      "Eagle CM8060+ Ceramic Plus thermal insulation and Shield Pro window tint with a 10-year warranty — the first in the Middle East. Fitted at ShieldPlusEGY in Dokki and Nasr City.",
  },
  ar: {
    title: "تظليل — إيجل CM8060+ وشيلد برو بضمان ١٠ سنوات",
    description:
      "عزل حراري إيجل CM8060+ سيراميك بلس وتظليل شيلد برو بضمان ١٠ سنوات — الأول في الشرق الأوسط. تركيب في شيلد بلس بالدقي ومدينة نصر.",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "en";
  return pageMetadata(locale, "thermal-insulation", COPY);
}

export default async function ThermalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const t = getDict(locale);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: THERMAL.name.en,
      category: "Automotive window film",
      description: `Eagle CM8060+ Ceramic Plus thermal insulation film, American original, with a ${THERMAL.warrantyYears}-year warranty.`,
      offers: {
        "@type": "Offer",
        price: THERMAL.priceEGP,
        priceCurrency: "EGP",
        availability: "https://schema.org/InStock",
        seller: { "@type": "Organization", name: BUSINESS.name },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: `${WINDOW_TINT.name.en} Window Tint`,
      category: "Automotive window film",
      description: `Shield Pro window tint with a ${WINDOW_TINT.warrantyYears}-year warranty — the first 10-year warranty window tint in the Middle East.`,
      offers: {
        "@type": "Offer",
        price: WINDOW_TINT.priceEGP,
        priceCurrency: "EGP",
        availability: "https://schema.org/InStock",
        seller: { "@type": "Organization", name: BUSINESS.name },
      },
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader eyebrow={t.thermal.eyebrow} title={t.thermal.title} body={t.thermal.body}>
        <WhatsAppButton href={waInterest(THERMAL.name[locale], locale)}>
          {t.cta.appointment}
        </WhatsAppButton>
      </PageHeader>

      <Section>
        <div className="grid gap-9 lg:grid-cols-2 lg:gap-10">
          {/* Eagle CM8060+ */}
          <Reveal className="rounded-2xl border border-border bg-card p-7 sm:p-9">
            <h2 className="font-display text-[24px] font-semibold tracking-wide uppercase">
              {THERMAL.name[locale]}
            </h2>
            <p className="mt-1.5 text-[14px] text-muted">{THERMAL.origin[locale]}</p>

            <p className="mt-6 force-ltr font-display text-[34px] leading-none font-semibold">
              {formatPrice(THERMAL.priceEGP, locale)}
            </p>

            <dl className="mt-6">
              <SpecRow
                label={t.common.warranty}
                value={formatWarranty(THERMAL.warrantyYears, locale)}
                emphasis
              />
              <SpecRow label="Type" value={THERMAL.type[locale]} />
            </dl>

            <div className="mt-5 flex flex-wrap gap-2">
              <FeaturePill>{THERMAL.grade[locale]}</FeaturePill>
              <FeaturePill>{THERMAL.origin[locale]}</FeaturePill>
            </div>

            <WhatsAppButton
              href={waInterest(THERMAL.name[locale], locale)}
              className="mt-8 w-full"
            >
              {t.cta.appointment}
            </WhatsAppButton>
          </Reveal>

          {/* Shield Pro Window Tint */}
          <Reveal delay={80} className="rounded-2xl border border-accent/30 bg-card p-7 sm:p-9">
            <div className="mb-4 inline-block rounded-full bg-accent/10 px-3 py-1 text-[12px] font-semibold tracking-wide text-accent uppercase">
              {locale === "ar" ? "الأول في الشرق الأوسط" : "First in the Middle East"}
            </div>

            <h2 className="font-display text-[24px] font-semibold tracking-wide uppercase">
              {WINDOW_TINT.name[locale]}
            </h2>
            <p className="mt-1.5 text-[14px] text-muted">{WINDOW_TINT.origin[locale]}</p>

            <p className="mt-6 force-ltr font-display text-[34px] leading-none font-semibold">
              {formatPrice(WINDOW_TINT.priceEGP, locale)}
            </p>

            <dl className="mt-6">
              <SpecRow
                label={t.common.warranty}
                value={formatWarranty(WINDOW_TINT.warrantyYears, locale)}
                emphasis
              />
            </dl>

            <div className="mt-5 flex flex-wrap gap-2">
              <FeaturePill>
                {locale === "ar" ? "ضمان ١٠ سنوات" : "10-year warranty"}
              </FeaturePill>
              <FeaturePill>{WINDOW_TINT.origin[locale]}</FeaturePill>
            </div>

            <p className="mt-5 text-[13.5px] leading-relaxed text-muted">
              {locale === "ar"
                ? "أول تظليل في الشرق الأوسط بضمان ١٠ سنوات."
                : "The first window tint to carry a 10-year warranty across the entire Middle East."}
            </p>

            <WhatsAppButton
              href={waInterest(WINDOW_TINT.name[locale], locale)}
              className="mt-8 w-full"
            >
              {t.cta.appointment}
            </WhatsAppButton>
          </Reveal>
        </div>
      </Section>

      {/* Media + explainer */}
      <Section tone="surface">
        <div className="grid gap-9 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <MediaTile
            src="/media/tint-windscreen.jpeg"
            alt={
              locale === "ar"
                ? "فني بيركّب فيلم على الزجاج الأمامي لسيارة ويسحب المياه بالمعصفة داخل المركز"
                : "An installer squeegeeing wet-applied film across a car's windscreen in the studio"
            }
            locale={locale}
            delay={90}
            className="!aspect-[4/5]"
          />

          <div className="flex flex-col gap-6">
            <Reveal className="rounded-2xl border border-border bg-card p-7 sm:p-9">
              <h2 className="font-display text-[20px] font-semibold tracking-wide uppercase">
                {t.thermal.distinctionTitle}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {t.thermal.distinctionBody}
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-card-hi p-5">
                  <ShieldIcon size={24} className="text-accent" />
                  <h3 className="mt-3.5 font-display text-[15px] font-semibold tracking-wide uppercase">
                    {t.nav.ppf}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                    {t.hero.badge1}
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-card-hi p-5">
                  <SunIcon size={24} className="text-sun" />
                  <h3 className="mt-3.5 font-display text-[15px] font-semibold tracking-wide uppercase">
                    {t.nav.thermal}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                    {t.hero.badge2}
                  </p>
                </div>
              </div>
            </Reveal>

            <Note>{t.thermal.specsNote}</Note>
          </div>
        </div>
      </Section>

      <Section id="request">
        <div className="mx-auto max-w-3xl">
          <AppointmentForm locale={locale} defaultService="thermal" />
        </div>
      </Section>

      <ClosingCta locale={locale} />
    </>
  );
}
