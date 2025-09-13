import React from 'react';
import { Heart, ShoppingCart, Filter } from 'lucide-react';

interface HeaderProps {
  likedItems: number[];
  totalCartItems: number;
  showLikedOnly: boolean;
  onToggleLikedOnly: () => void;
  onOpenCart: () => void;
  onOpenMobileFilter: () => void;
}

const Header: React.FC<HeaderProps> = ({
  likedItems,
  totalCartItems,
  showLikedOnly,
  onToggleLikedOnly,
  onOpenCart,
  onOpenMobileFilter,
}) => {
  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={onOpenMobileFilter}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              <Filter className="h-5 w-5" />
            </button>
            <div className="text-xl sm:text-2xl font-bold text-gray-900">STORE</div>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button
              onClick={onToggleLikedOnly}
              className={`relative p-2 rounded-full transition-colors ${
                showLikedOnly ? 'bg-red-100 text-red-600' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Heart
                className={`h-5 w-5 sm:h-6 sm:w-6 ${showLikedOnly ? 'fill-current' : ''}`}
              />
              {likedItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center">
                  {likedItems.length}
                </span>
              )}
            </button>
            <div className="relative">
              <button
                onClick={onOpenCart}
                className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
              >
                <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6" />
                {totalCartItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center">
                    {totalCartItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
