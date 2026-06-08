import * as React from "react";
import { useShopStore, MATERIALS, TYPES } from "@/stores/shop-store";
import { Checkbox } from "@/components/ui/checkbox";
import { Toggle } from "@/components/ui/toggle";

interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
}

function FilterSection({ title, children }: FilterSectionProps) {
  return (
    <div className="flex flex-col" style={{ gap: "var(--filter-section-gap)" }}>
      <p className="filter-section-label">{title}</p>
      {children}
    </div>
  );
}

export function FilterSidebar() {
  const {
    search, setSearch,
    materials, toggleMaterial,
    types, toggleType,
    inStockOnly, setInStockOnly,
    clearFilters,
  } = useShopStore();

  const hasActiveFilters =
    materials.length > 0 || types.length > 0 || inStockOnly || search !== "";

  return (
    <aside className="filter-sidebar">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold" style={{ color: "var(--color-ink)" }}>
          Filters
        </span>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-xs bg-transparent border-0 cursor-pointer p-0 hover:underline"
            style={{ color: "var(--color-subtle)" }}
          >
            Clear all
          </button>
        )}
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search Razors"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="filter-search"
      />

      {/* Material */}
      <FilterSection title="Material">
        {MATERIALS.map((m) => (
          <Checkbox
            key={m}
            id={`material-${m}`}
            label={m}
            checked={materials.includes(m)}
            onChange={() => toggleMaterial(m)}
          />
        ))}
      </FilterSection>

      {/* Type */}
      <FilterSection title="Type">
        {TYPES.map((t) => (
          <Checkbox
            key={t}
            id={`type-${t}`}
            label={t}
            checked={types.includes(t)}
            onChange={() => toggleType(t)}
          />
        ))}
      </FilterSection>

      {/* In stock toggle */}
      <div className="flex items-center justify-between">
        <label
          htmlFor="in-stock-toggle"
          className="text-sm cursor-pointer"
          style={{ color: "var(--color-ink)" }}
        >
          In stock only
        </label>
        <Toggle
          id="in-stock-toggle"
          checked={inStockOnly}
          onChange={setInStockOnly}
        />
      </div>
    </aside>
  );
}
