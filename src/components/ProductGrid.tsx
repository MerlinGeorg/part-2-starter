import * as React from "react";
import { useShopStore, RAZORS, SortOption } from "@/stores/shop-store";
import { RazorCard } from "@/components/RazorCard";
import { ActiveFilterPills } from "@/components/ActiveFilterPills";

const SORT_LABELS: Record<SortOption, string> = {
  featured: "Featured",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  name: "Name",
};

export function ProductGrid() {
  const { search, materials, types, inStockOnly, sort, setSort, selectedId, setSelected } =
    useShopStore();

  const filtered = RAZORS.filter((r) => {
    if (search && !r.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (materials.length && !materials.some((m) => r.material.toLowerCase().includes(m.toLowerCase()))) return false;
    if (types.length && !types.includes(r.type)) return false;
    if (inStockOnly && !r.inStock) return false;
    return true;
  }).sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "name") return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="flex-1 min-w-0 space-y-4">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-foreground">
          {filtered.length} {filtered.length === 1 ? "razor" : "razors"}
        </p>
        <SortDropdown value={sort} onChange={setSort} />
      </div>

      {/* Active filter pills */}
      <ActiveFilterPills />

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="product-grid">
          {filtered.map((razor) => (
            <RazorCard
              key={razor.id}
              razor={razor}
              selected={selectedId === razor.id}
              onSelect={(id) => setSelected(selectedId === id ? null : id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <p className="text-sm font-medium text-foreground">No razors found</p>
          <p className="text-xs text-muted-foreground mt-1">Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}

function SortDropdown({
  value,
  onChange,
}: {
  value: SortOption;
  onChange: (s: SortOption) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 text-sm border border-border rounded-md px-3 py-1.5 bg-background hover:bg-secondary transition-colors"
      >
        <span>Sort: {SORT_LABELS[value]}</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 w-44 rounded-lg border border-border bg-card shadow-md z-10 py-1 overflow-hidden">
          {(Object.keys(SORT_LABELS) as SortOption[]).map((opt) => (
            <button
              key={opt}
              onClick={() => {
                onChange(opt);
                setOpen(false);
              }}
              className={`w-full text-left px-3 py-2 text-sm transition-colors hover:bg-secondary ${
                value === opt ? "font-medium text-foreground" : "text-muted-foreground"
              }`}
            >
              {SORT_LABELS[opt]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}