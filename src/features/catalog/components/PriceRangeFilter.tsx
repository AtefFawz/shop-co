"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useFilterStore } from "@/store/filterStore";
import { useLocale } from "@/shared/i18n/LocaleProvider";
import { formatCurrency } from "@/lib/formatCurrency";

const MAX_PRICE = 5000;
const PRESETS = [150, 500, 1500, MAX_PRICE];

export default function PriceRangeFilter() {
  const { t, locale, direction } = useLocale();
  // The store is the source of truth: null means "all prices" (slider at max).
  const storePrice = useFilterStore((s) => s.currentPrice);
  const filterPrice = useFilterStore((s) => s.filterPrice);
  const [price, setPrice] = useState<number>(storePrice ?? MAX_PRICE);

  // Keep the slider in sync when the store changes elsewhere (reset, URL, drawer).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPrice(storePrice ?? MAX_PRICE);
  }, [storePrice]);

  const commit = (val: number) => {
    setPrice(val);
    filterPrice(val >= MAX_PRICE ? null : val);
  };

  const applyPreset = (val: number) => commit(val);

  return (
    <div dir={direction} className="w-full py-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-black uppercase tracking-[0.16em] text-secondary">
          {t("priceCeiling")}
        </span>
        <span className="rounded-lg bg-action px-2.5 py-0.5 font-mono text-xs font-black text-on-action">
          {price >= MAX_PRICE ? t("allPrices") : `${t("upTo")} ${formatCurrency(price, locale)}`}
        </span>
      </div>

      <div className="px-1">
        <input
          type="range"
          className="price-range"
          aria-label={t("priceCeiling")}
          aria-valuetext={price >= MAX_PRICE ? t("allPrices") : formatCurrency(price, locale)}
          min={0}
          max={MAX_PRICE}
          step={10}
          value={price}
          style={{ "--fill": `${(price / MAX_PRICE) * 100}%` } as CSSProperties}
          onChange={(e) => setPrice(Number(e.target.value))}
          onPointerUp={(e) => commit(Number(e.currentTarget.value))}
          onKeyUp={(e) => commit(Number(e.currentTarget.value))}
          onBlur={(e) => commit(Number(e.currentTarget.value))}
        />
      </div>

      <div className="mt-1 flex justify-between font-mono text-xs font-bold text-muted">
        <span>{formatCurrency(0, locale)}</span>
        <span>{formatCurrency(MAX_PRICE, locale)}</span>
      </div>

      {/* Quick Price Presets */}
      <div className="mt-3 grid grid-cols-4 gap-1.5">
        {PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => applyPreset(preset)}
            className={`cursor-pointer rounded-lg border py-1 font-mono text-xs font-black uppercase transition-all ${
              price === preset
                ? "border-border-strong bg-action text-on-action"
                : "border-border bg-surface-subtle text-secondary hover:border-border-strong"
            }`}
          >
            {preset === MAX_PRICE ? t("allPrices") : `${t("upTo")} ${formatCurrency(preset, locale)}`}
          </button>
        ))}
      </div>
    </div>
  );
}
