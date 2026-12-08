"use client";

import { useEffect, useState } from "react";
import { SlidersHorizontal, X, RotateCcw, Sparkles } from "lucide-react";
import { ProductCategoryFilter } from "@/features/catalog/components/ProductCategoryFilter";
import { ProductStyleFilter } from "@/features/catalog/components/ProductStyleFilter";
import PriceRangeFilter from "@/features/catalog/components/PriceRangeFilter";
import { ProductColorFilter } from "@/features/catalog/components/ProductColorFilter";
import { ProductSizeFilter } from "@/features/catalog/components/ProductSizeFilter";
import { countActiveFilters, useFilterStore } from "@/store/filterStore";
import { useLocale } from "@/shared/i18n/LocaleProvider";
import { AvailabilityFilterControls } from "@/features/catalog/components/AvailabilityFilterControls";

const CATEGORIES = ["T-SHIRT", "SHIRT", "PANTS", "JEANS"];
const DRESS_STYLES = ["Casual", "Formal", "Party", "Gym"];

type MobileCatalogFilterDrawerProps = { resultCount: number };

export default function MobileCatalogFilterDrawer({ resultCount }: MobileCatalogFilterDrawerProps) {
  const { t, direction } = useLocale();
  const reset = useFilterStore((e) => e.resetFilter);
  const currentSection = useFilterStore((s) => s.currentSection);
  const currentType = useFilterStore((s) => s.currentType);
  const currentStyle = useFilterStore((s) => s.currentStyle);
  const [open, setOpen] = useState(false);

  // Close on Escape and lock page scroll while the sheet is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const activeCount = useFilterStore((s) => countActiveFilters(s));
  const filterLabels: Record<string, string> = {
    "T-SHIRT": t("adminSectionTShirt"),
    SHIRT: t("adminSectionShirt"),
    PANTS: t("adminSectionPants"),
    JEANS: t("adminSectionJeans"),
    Casual: t("casual"),
    Formal: t("formal"),
    Party: t("party"),
    Gym: t("gym"),
  };
  const activeFilterLabel =
    [currentSection, currentStyle, currentType]
      .filter(Boolean)
      .map((value) => filterLabels[String(value)] || String(value))[0] || t("catalogAllCollections");

  return (
    <div
      dir={direction}
      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3 shadow-2xs"
    >
      {/* Left Mobile Telemetry */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-black uppercase tracking-wider text-primary">{activeFilterLabel}</p>
        <p className="text-xs font-semibold text-muted">
          {resultCount} {t("products")}
        </p>
      </div>

      {/* Right Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-action px-4 py-2.5 text-xs font-black uppercase tracking-widest text-on-action shadow-xs active:scale-95"
      >
        <SlidersHorizontal size={13} />
        <span>{t("filters")}</span>
        {activeCount > 0 && (
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-success font-mono text-xs font-black text-on-success">
            {activeCount}
          </span>
        )}
      </button>

      {/* Bottom sheet */}
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end">
          <div aria-hidden="true" className="route-enter absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t("catalogFiltersTitle")}
            dir={direction}
            className="sheet-enter relative max-h-[88vh] w-full overflow-y-auto rounded-t-[28px] bg-surface-raised text-primary shadow-2xl"
          >
            <div className="px-5 pb-8 pt-3">
              {/* Drag Handle */}
              <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-surface-hover" />

              {/* Drawer Header */}
              <div className="mb-4 flex items-center justify-between border-b border-border-subtle pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-action text-on-action">
                    <SlidersHorizontal size={14} />
                  </span>
                  <div>
                    <span className="block text-sm font-black uppercase tracking-tight text-primary">
                      {t("catalogFiltersTitle")}
                    </span>
                    <span className="block text-xs font-semibold text-muted">
                      {resultCount} {t("products")}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-1 rounded-xl border border-border px-3 py-1.5 text-xs font-black uppercase tracking-widest text-secondary"
                  >
                    <RotateCcw size={11} />
                    <span>{t("reset")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-surface-muted text-secondary"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>

              {/* Filter Sections */}
              <div className="divide-y divide-border-subtle">
                <div className="pb-4">
                  <p className="mb-2.5 text-xs font-black uppercase tracking-[0.18em] text-muted">
                    {t("catalogCategory")}
                  </p>
                  <ProductCategoryFilter content={CATEGORIES} />
                </div>

                <PriceRangeFilter />
                <ProductColorFilter />
                <ProductSizeFilter />
                <AvailabilityFilterControls />

                <div className="pt-4">
                  <p className="mb-2.5 text-xs font-black uppercase tracking-[0.18em] text-muted">
                    {t("dressAesthetic")}
                  </p>
                  <ProductStyleFilter content={DRESS_STYLES} />
                </div>
              </div>

              {/* Sticky Apply Button */}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-action py-4 text-xs font-black uppercase tracking-[0.2em] text-on-action shadow-lg active:scale-98"
              >
                <Sparkles size={13} />
                <span>
                  {t("exploreProducts")} · {resultCount}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
