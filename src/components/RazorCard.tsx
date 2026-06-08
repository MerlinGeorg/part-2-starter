import { cn } from "@/lib/utils";
import { Razor } from "@/stores/shop-store";

interface RazorCardProps {
  razor: Razor;
  selected: boolean;
  onSelect: (id: string) => void;
}

export function RazorCard({ razor, selected, onSelect }: RazorCardProps) {
  return (
    <article
      className="product-card"
      data-selected={selected ? "true" : "false"}
    >
      {/* Image placeholder */}
      <div className="product-image-placeholder" aria-hidden="true" />

      {/* Content */}
      <div className="flex flex-col gap-3 flex-1 p-4">
        <div>
          <p className="text-sm font-medium leading-snug" style={{ color: "var(--color-ink)" }}>
            {razor.name}
          </p>
          <p className="text-xs mt-0.5" style={{ color: "var(--color-subtle)" }}>
            {razor.material}
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-sm font-semibold" style={{ color: "var(--color-ink)" }}>
            ${razor.price}
          </span>
          <button
            onClick={() => onSelect(razor.id)}
            className={cn(
              "px-3 py-1 rounded-md text-xs font-medium border transition-colors",
              selected
                ? "bg-[#1A1A1A] text-white border-[#1A1A1A]"
                : "bg-white border-[#E5E5E5] hover:bg-gray-50"
            )}
            style={{ color: selected ? "#ffffff" : "var(--color-ink)" }}
          >
            {selected ? (
              <span className="flex items-center gap-1">
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path
                    d="M1 4L3.5 6.5L9 1"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Selected
              </span>
            ) : (
              "Select"
            )}
          </button>
        </div>
      </div>
    </article>
  );
}