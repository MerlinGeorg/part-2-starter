import { FilterSidebar } from "@/components/FilterSidebar.tsx";
import { ProductGrid } from "@/components/ProductGrid.tsx";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Page header */}
        <header className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Shop Razors
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Precision-engineered safety razors. Filter to find your setting.
          </p>
        </header>

        {/* Layout: sidebar + grid */}
        <div className="flex gap-6 items-start">
          <FilterSidebar />
          <ProductGrid />
        </div>
      </div>
    </div>
  );
}
