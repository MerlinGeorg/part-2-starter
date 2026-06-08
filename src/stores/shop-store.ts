import { create } from "zustand";

export type SortOption = "featured" | "price-asc" | "price-desc" | "name";

export interface Razor {
  id: string;
  name: string;
  material: string;
  type: "Adjustable" | "Fixed";
  price: number;
  inStock: boolean;
}

interface ShopState {
  search: string;
  materials: string[];
  types: string[];
  inStockOnly: boolean;
  sort: SortOption;
  selectedId: string | null;

  setSearch: (v: string) => void;
  toggleMaterial: (m: string) => void;
  toggleType: (t: string) => void;
  setInStockOnly: (v: boolean) => void;
  setSort: (s: SortOption) => void;
  setSelected: (id: string | null) => void;
  clearFilters: () => void;
}

export const MATERIALS = ["Chrome", "Gunmetal", "White Chrome", "Rose Gold"];
export const TYPES = ["Adjustable", "Fixed"];

export const RAZORS: Razor[] = [
  { id: "6s", name: "Rockwell 6S Adjustable", material: "Stainless Steel", type: "Adjustable", price: 120, inStock: true },
  { id: "6c", name: "Rockwell 6C", material: "Chrome", type: "Fixed", price: 80, inStock: true },
  { id: "t2", name: "Rockwell T2", material: "Gunmetal", type: "Adjustable", price: 50, inStock: true },
  { id: "r1", name: "Rockwell R1", material: "White Chrome", type: "Fixed", price: 40, inStock: true },
  { id: "mt", name: "Rockwell Model T", material: "Matte Black", type: "Adjustable", price: 150, inStock: false },
  { id: "2c", name: "Rockwell 2C", material: "Chrome", type: "Fixed", price: 30, inStock: true },
  { id: "m1", name: "Rockwell M1", material: "Rose Gold", type: "Fixed", price: 95, inStock: true },
  { id: "gs", name: "Rockwell GS Pro", material: "Gunmetal", type: "Fixed", price: 65, inStock: false },
];

export const useShopStore = create<ShopState>((set) => ({
  search: "",
  materials: [],
  types: [],
  inStockOnly: true,
  sort: "featured",
  selectedId: null,

  setSearch: (v) => set({ search: v }),
  toggleMaterial: (m) =>
    set((s) => ({
      materials: s.materials.includes(m)
        ? s.materials.filter((x) => x !== m)
        : [...s.materials, m],
    })),
  toggleType: (t) =>
    set((s) => ({
      types: s.types.includes(t)
        ? s.types.filter((x) => x !== t)
        : [...s.types, t],
    })),
  setInStockOnly: (v) => set({ inStockOnly: v }),
  setSort: (s) => set({ sort: s }),
  setSelected: (id) => set({ selectedId: id }),
  clearFilters: () =>
    set({ search: "", materials: [], types: [], inStockOnly: false, selectedId: null }),
}));