"use client";

import { useMemo, useState } from "react";

import type { Locale } from "@/lib/business";
import {
  FILMS,
  formatPrice,
  formatThickness,
  formatWarranty,
  type Film,
} from "@/lib/catalog";
import { asset } from "@/lib/asset";
import { getDict } from "@/lib/i18n";
import { waInterest } from "@/lib/whatsapp";
import { CheckIcon } from "./Icons";

type SortKey = "priceEGP" | "warrantyYears" | "thickness";
type SortDir = "asc" | "desc";

function SortChip({
  label,
  active,
  dir,
  onClick,
}: {
  label: string;
  active: boolean;
  dir: SortDir;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 font-display text-[12px] uppercase tracking-[0.08em] transition-colors ${
        active
          ? "border-accent bg-accent/10 text-accent"
          : "border-border bg-card text-muted hover:border-border-hi hover:text-fg"
      }`}
    >
      {label}
      {active && (
        <span aria-hidden="true" className="text-[10px]">
          {dir === "asc" ? "▲" : "▼"}
        </span>
      )}
    </button>
  );
}

function FeatureDot({ active, label }: { active: boolean; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[12.5px]">
      {active ? (
        <CheckIcon size={14} className="shrink-0 text-accent" />
      ) : (
        <span className="inline-block h-3.5 w-3.5 shrink-0 text-center text-muted/40">—</span>
      )}
      <span className={active ? "text-fg" : "text-muted/50"}>{label}</span>
    </span>
  );
}

export function FilmComparison({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const [sortKey, setSortKey] = useState<SortKey>("priceEGP");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const rows = useMemo(() => {
    return [...FILMS].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (av === null && bv === null) return 0;
      if (av === null) return 1;
      if (bv === null) return -1;
      return sortDir === "asc" ? av - bv : bv - av;
    });
  }, [sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  return (
    <div>
      {/* Sort controls */}
      <div className="mb-6 flex flex-wrap gap-2">
        <SortChip
          label={t.common.price}
          active={sortKey === "priceEGP"}
          dir={sortDir}
          onClick={() => toggleSort("priceEGP")}
        />
        <SortChip
          label={t.common.warranty}
          active={sortKey === "warrantyYears"}
          dir={sortDir}
          onClick={() => toggleSort("warrantyYears")}
        />
        <SortChip
          label={t.common.thickness}
          active={sortKey === "thickness"}
          dir={sortDir}
          onClick={() => toggleSort("thickness")}
        />
      </div>

      {/* Film cards grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {rows.map((film: Film) => (
          <div
            key={film.slug}
            className="flex flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-border-hi"
          >
            {/* Brand logo + name */}
            <div className="flex items-start gap-3">
              {film.image && (
                <img
                  src={asset(film.image)}
                  alt=""
                  className="h-8 w-8 shrink-0 rounded object-contain"
                  loading="lazy"
                />
              )}
              <div className="min-w-0">
                <h3 className="font-display text-[14px] leading-tight font-semibold tracking-wide uppercase">
                  {film.name[locale]}
                </h3>
                <p className="mt-0.5 truncate text-[12px] text-muted">
                  {film.origin ? film.origin[locale] : t.common.notSupplied}
                </p>
              </div>
            </div>

            {/* Price */}
            <p className="mt-4 force-ltr font-display text-[22px] leading-none font-semibold text-fg">
              {formatPrice(film.priceEGP, locale)}
            </p>

            {/* Specs row */}
            <div className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[13px]">
              <div>
                <span className="text-[11px] uppercase tracking-wider text-muted">
                  {t.common.warranty}
                </span>
                <p className="force-ltr font-semibold">
                  {formatWarranty(film.warrantyYears, locale)}
                </p>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-muted">
                  {t.common.thickness}
                </span>
                <p className="force-ltr font-semibold">
                  {formatThickness(film.thickness, locale)}
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1">
              <FeatureDot active={film.selfHealing} label={t.common.selfHealing} />
              <FeatureDot active={film.nanoCeramic} label={t.common.nanoCeramic} />
              <FeatureDot active={film.antiYellowing} label={t.common.antiYellowing} />
            </div>

            {/* CTA */}
            <div className="mt-auto pt-4">
              <a
                href={waInterest(film.name[locale], locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-display text-[12px] tracking-wider text-accent uppercase hover:underline"
              >
                {t.cta.askAbout}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
