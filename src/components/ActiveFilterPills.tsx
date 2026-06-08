import * as React from "react";
import { useShopStore } from "@/stores/shop-store";

function FilterPill({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <span className="filter-pill">
      {label}
      <button
        onClick={onRemove}
        className="filter-pill-remove"
        aria-label={`Remove ${label} filter`}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path
            d="M2 2L8 8M8 2L2 8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </span>
  );
}

export function ActiveFilterPills() {
  const { materials, toggleMaterial, types, toggleType, inStockOnly, setInStockOnly } =
    useShopStore();

  const pills: { label: string; onRemove: () => void }[] = [
    ...materials.map((m) => ({ label: m, onRemove: () => toggleMaterial(m) })),
    ...types.map((t) => ({ label: t, onRemove: () => toggleType(t) })),
    ...(inStockOnly ? [{ label: "In stock", onRemove: () => setInStockOnly(false) }] : []),
  ];

  if (pills.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {pills.map((p) => (
        <FilterPill key={p.label} label={p.label} onRemove={p.onRemove} />
      ))}
    </div>
  );
}