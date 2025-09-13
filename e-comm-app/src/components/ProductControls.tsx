import React from 'react';
import { Grid, List } from 'lucide-react';
import type { ViewMode, SortOption } from '../types';

interface ProductControlsProps {
  resultsCount: number;
  viewMode: ViewMode;
  sortBy: SortOption;
  onViewModeChange: (mode: ViewMode) => void;
  onSortChange: (sortBy: SortOption) => void;
}

const ProductControls: React.FC<ProductControlsProps> = ({
  resultsCount,
  viewMode,
  sortBy,
  onViewModeChange,
  onSortChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 gap-3">
      <h1 className="text-lg sm:text-2xl font-bold text-gray-900">
        {resultsCount} result{resultsCount !== 1 ? 's' : ''} for clothes
      </h1>
      <div className="flex items-center gap-2 sm:gap-4">
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => onViewModeChange('grid')}
            className={`p-2 rounded ${viewMode === 'grid' ? 'bg-gray-200' : 'hover:bg-gray-100'}`}
          >
            <Grid className="h-4 w-4" />
          </button>
          <button
            onClick={() => onViewModeChange('list')}
            className={`p-2 rounded ${viewMode === 'list' ? 'bg-gray-200' : 'hover:bg-gray-100'}`}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
          className="text-sm border border-gray-200 rounded-lg px-2 sm:px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
        >
          <option>Popular</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Name: A to Z</option>
          <option>Name: Z to A</option>
          <option>Brand: A to Z</option>
          <option>Brand: Z to A</option>
          <option>Newest</option>
        </select>
      </div>
    </div>
  );
};

export default ProductControls;
