import React, { useState } from "react";
import { Search, X } from "lucide-react";
import type { Brand } from "../types";

interface FilterSidebarProps {
  brands: Brand[];
  sizes: string[];
  colors: string[];
  selectedBrands: string[];
  selectedSizes: string[];
  selectedColors: string[];
  priceRange: [number, number];
  onToggleBrand: (brand: string) => void;
  onToggleSize: (size: string) => void;
  onToggleColor: (color: string) => void;
  onPriceChange: (range: [number, number]) => void;
  isMobile?: boolean;
  onClose?: () => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  brands,
  sizes,
  colors,
  selectedBrands,
  selectedSizes,
  selectedColors,
  priceRange,
  onToggleBrand,
  onToggleSize,
  onToggleColor,
  onPriceChange,
  isMobile = false,
  onClose,
}) => {
  const [brandSearchTerm, setBrandSearchTerm] = useState("");

  const filteredBrands = brands.filter((brand) =>
    brand.name.toLowerCase().includes(brandSearchTerm.toLowerCase())
  );

  return (
    <div
      className={`bg-white rounded-lg p-4 sm:p-6 h-fit shadow-sm ${
        isMobile ? "w-full" : "w-full lg:w-80"
      }`}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Filter</h2>
        {isMobile && onClose && (
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search brands"
            value={brandSearchTerm}
            onChange={(e) => setBrandSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>
        <div className="space-y-2 mt-2">
          {filteredBrands.map((brand) => (
            <label key={brand.name} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand.name)}
                onChange={() => onToggleBrand(brand.name)}
                className="h-4 w-4 text-teal-600 border-gray-300 rounded"
              />
              <span className="ml-2 text-sm text-gray-700">{brand.name}</span>
              <span className="ml-auto text-xs text-gray-400">{brand.count}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="font-semibold text-gray-900 text-sm">Price</label>
        <input
          type="range"
          min={29}
          max={300000}
          value={priceRange[1]}
          onChange={(e) =>
            onPriceChange([priceRange[0], parseInt(e.target.value)])
          }
          className="w-full h-2 bg-teal-200 rounded-lg mt-2"
        />
        <div className="flex justify-between text-xs text-gray-600 mt-1">
          <span>{priceRange[0]} SAR</span>
          <span>{priceRange[1]} SAR</span>
        </div>
      </div>

      <div className="mb-6">
        <label className="font-semibold text-gray-900 text-sm">Size</label>
        <div className="flex flex-wrap gap-2 mt-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => onToggleSize(size)}
              className={`px-2 py-1 text-xs border rounded ${
                selectedSizes.includes(size)
                  ? "bg-teal-50 border-teal-500 text-teal-700"
                  : "border-gray-200 text-gray-700 hover:border-gray-300"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="font-semibold text-gray-900 text-sm">Color</label>
        <div className="flex flex-wrap gap-2 mt-2">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => onToggleColor(color)}
              className={`w-6 h-6 rounded-full border-2 ${
                selectedColors.includes(color)
                  ? "border-gray-800 scale-110"
                  : "border-gray-300 hover:border-gray-400"
              } ${
                color === "black"
                  ? "bg-black"
                  : color === "white"
                  ? "bg-white border-gray-300"
                  : `bg-${color}-500`
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
