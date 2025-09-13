import React from 'react';
import { Heart } from 'lucide-react';
import type { Product, ViewMode } from '../types';

interface ProductCardProps {
  product: Product;
  viewMode: ViewMode;
  isLiked: boolean;
  onToggleLike: (productId: number) => void;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  viewMode,
  isLiked,
  onToggleLike,
  onAddToCart,
}) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full object-cover ${viewMode === 'grid' ? 'h-48 sm:h-64 lg:h-80' : 'h-48 sm:h-32'}`}
        />
        {product.isNew && (
          <span className="absolute top-2 sm:top-4 left-2 sm:left-4 bg-teal-500 text-white px-2 py-1 text-xs rounded">
            New Arrival
          </span>
        )}
        <button
          onClick={() => onToggleLike(product.id)}
          className="absolute top-2 sm:top-4 right-2 sm:right-4 p-1.5 sm:p-2 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow"
        >
          <Heart
            className={`h-4 w-4 sm:h-5 sm:w-5 ${isLiked ? 'fill-red-500 text-red-500' : 'text-gray-400'}`}
          />
        </button>
      </div>
      <div className="p-3 sm:p-4">
        <p className="text-xs sm:text-sm text-gray-500 mb-1">{product.brand}</p>
        <h3 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center justify-between mb-3">
          <span className="text-base sm:text-lg font-bold text-teal-600">
            SAR {product.price.toFixed(2)}
          </span>
          <span className="text-xs sm:text-sm text-red-500">
            {product.itemsLeft} left!
          </span>
        </div>
        <button
          onClick={() => onAddToCart(product)}
          className="w-full bg-teal-600 text-white py-2 text-sm rounded-lg hover:bg-teal-700 transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
