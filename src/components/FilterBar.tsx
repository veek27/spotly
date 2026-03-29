"use client";

import { PlaceCategory, PlaceStatus } from "@/types/place";

interface FilterBarProps {
  selectedCategory: PlaceCategory | "all";
  selectedStatus: PlaceStatus | "all";
  onCategoryChange: (cat: PlaceCategory | "all") => void;
  onStatusChange: (status: PlaceStatus | "all") => void;
  neighborhoods: string[];
  selectedNeighborhood: string;
  onNeighborhoodChange: (n: string) => void;
}

const categoryFilters: { value: PlaceCategory | "all"; label: string }[] = [
  { value: "all", label: "Tous" },
  { value: "restaurant", label: "\uD83C\uDF7D\uFE0F Restos" },
  { value: "cafe", label: "\u2615 Cafés" },
  { value: "bar", label: "\uD83C\uDF78 Bars" },
  { value: "bakery", label: "\uD83E\uDD50 Boulang." },
  { value: "other", label: "Autre" },
];

const statusFilters: { value: PlaceStatus | "all"; label: string }[] = [
  { value: "all", label: "Tous" },
  { value: "to_try", label: "À tester" },
  { value: "tried", label: "Testés" },
  { value: "favorite", label: "\u2764\uFE0F Favoris" },
];

export default function FilterBar({
  selectedCategory,
  selectedStatus,
  onCategoryChange,
  onStatusChange,
  neighborhoods,
  selectedNeighborhood,
  onNeighborhoodChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-2">
      {/* Category filters */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
        {categoryFilters.map((f) => (
          <button
            key={f.value}
            onClick={() => onCategoryChange(f.value)}
            className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition ${
              selectedCategory === f.value
                ? "bg-[#FF3D2E] text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Status filters */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide">
        {statusFilters.map((f) => (
          <button
            key={f.value}
            onClick={() => onStatusChange(f.value)}
            className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition ${
              selectedStatus === f.value
                ? "bg-[#FF3D2E] text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {f.label}
          </button>
        ))}

        {/* Neighborhood dropdown */}
        {neighborhoods.length > 0 && (
          <select
            value={selectedNeighborhood}
            onChange={(e) => onNeighborhoodChange(e.target.value)}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border-none focus:outline-none focus:ring-2 focus:ring-red-200"
          >
            <option value="">Quartier</option>
            {neighborhoods.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}
