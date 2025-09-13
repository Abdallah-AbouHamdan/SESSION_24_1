import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import FilterSidebar from './components/FilterSidebar';
import ProductCard from './components/ProductCard';
import ProductControls from './components/ProductControls';
import CartSidebar from './components/CartSidebar';
import type { Product, CartItem, Brand, ViewMode, SortOption } from './types';
import './App.css';

const products: Product[] = [
  {
    id: 1,
    name: 'Shirt Soft Cotton',
    price: 40,
    brand: 'Uniqlo',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=400&fit=crop',
    isNew: true,
    itemsLeft: 12,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['beige', 'white', 'gray'],
  },
  {
    id: 2,
    name: 'Zip Up Neck Shirt',
    price: 40,
    brand: 'Uniqlo',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=400&fit=crop',
    isNew: true,
    itemsLeft: 12,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['gray', 'black', 'white'],
  },
  {
    id: 3,
    name: 'Classic Long Sleeve',
    price: 40,
    brand: 'Uniqlo',
    image: 'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=300&h=400&fit=crop',
    isNew: true,
    itemsLeft: 12,
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['gray', 'blue', 'white'],
  },
  {
    id: 4,
    name: 'Premium Cotton Tee',
    price: 35,
    brand: 'Nike',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=300&h=400&fit=crop',
    isNew: true,
    itemsLeft: 8,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['gray', 'black', 'navy'],
  },
  {
    id: 5,
    name: 'Athletic Polo Shirt',
    price: 55,
    brand: 'Adidas',
    image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=300&h=400&fit=crop',
    isNew: true,
    itemsLeft: 15,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['blue', 'gray', 'white'],
  },
  {
    id: 6,
    name: 'Casual Button Down',
    price: 65,
    brand: 'Puma',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300&h=400&fit=crop',
    isNew: true,
    itemsLeft: 6,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['beige', 'white', 'gray'],
  },
];

const brands: Brand[] = [
  { name: 'Nike', count: 23 },
  { name: 'Adidas', count: 15 },
  { name: 'Apple', count: 40 },
  { name: 'New Balance', count: 10 },
  { name: 'Puma', count: 20 },
  { name: 'Uniqlo', count: 8 },
];

const sizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];
const colors = ['black', 'red', 'yellow', 'green', 'purple', 'blue', 'orange', 'gray'];

const App: React.FC = () => {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([29, 300000]);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('Popular');
  const [likedItems, setLikedItems] = useState<number[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showLikedOnly, setShowLikedOnly] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter((product) => {
      const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
      const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];
      const sizeMatch = selectedSizes.length === 0 || selectedSizes.some((size) => product.sizes.includes(size));
      const colorMatch = selectedColors.length === 0 || selectedColors.some((color) => product.colors.includes(color));
      const likedMatch = !showLikedOnly || likedItems.includes(product.id);

      return brandMatch && priceMatch && sizeMatch && colorMatch && likedMatch;
    });

    switch (sortBy) {
      case 'Price: Low to High':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'Price: High to Low':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'Name: A to Z':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'Name: Z to A':
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'Brand: A to Z':
        filtered.sort((a, b) => a.brand.localeCompare(b.brand));
        break;
      case 'Brand: Z to A':
        filtered.sort((a, b) => b.brand.localeCompare(a.brand));
        break;
      case 'Newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    return filtered;
  }, [selectedBrands, priceRange, selectedSizes, selectedColors, showLikedOnly, likedItems, sortBy]);

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const toggleBrand = (brand: string) =>
    setSelectedBrands((prev) => (prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]));

  const toggleSize = (size: string) =>
    setSelectedSizes((prev) => (prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]));

  const toggleColor = (color: string) =>
    setSelectedColors((prev) => (prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]));

  const toggleLike = (productId: number) =>
    setLikedItems((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]));

  const addToCart = (product: Product) => {
    const defaultSize = product.sizes[0];
    const defaultColor = product.colors[0];

    setCartItems((prev) => {
      const existingItem = prev.find(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === defaultSize &&
          item.selectedColor === defaultColor
      );
      if (existingItem) {
        return prev.map((item) =>
          item === existingItem ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1, selectedSize: defaultSize, selectedColor: defaultColor }];
    });
  };

  const updateCartItemQuantity = (index: number, newQuantity: number) => {
    setCartItems(prev =>
      newQuantity <= 0
        ? prev.filter((_, i) => i !== index)
        : prev.map((item, i) =>
            i === index ? { ...item, quantity: newQuantity } : item
          )
    );
  };
  

  const clearCart = () => setCartItems([]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header
        likedItems={likedItems}
        totalCartItems={totalCartItems}
        showLikedOnly={showLikedOnly}
        onToggleLikedOnly={() => setShowLikedOnly(!showLikedOnly)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenMobileFilter={() => setIsMobileFilterOpen(true)}
      />

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-8">
        <div className="flex gap-4 lg:gap-8">
          <div className="hidden lg:block flex-shrink-0">
            <FilterSidebar
              brands={brands}
              sizes={sizes}
              colors={colors}
              selectedBrands={selectedBrands}
              selectedSizes={selectedSizes}
              selectedColors={selectedColors}
              priceRange={priceRange}
              onToggleBrand={toggleBrand}
              onToggleSize={toggleSize}
              onToggleColor={toggleColor}
              onPriceChange={setPriceRange}
            />
          </div>

          <div className="flex-1 min-w-0">
            <ProductControls
              resultsCount={filteredAndSortedProducts.length}
              viewMode={viewMode}
              sortBy={sortBy}
              onViewModeChange={setViewMode}
              onSortChange={setSortBy}
            />

            <div
              className={`grid gap-3 sm:gap-6 ${
                viewMode === 'grid' ? 'grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
              }`}
            >
              {filteredAndSortedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  viewMode={viewMode}
                  isLiked={likedItems.includes(product.id)}
                  onToggleLike={toggleLike}
                  onAddToCart={addToCart}
                />
              ))}
            </div>

            {filteredAndSortedProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {isMobileFilterOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0" onClick={() => setIsMobileFilterOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-full max-w-sm bg-white overflow-y-auto">
            <FilterSidebar
              brands={brands}
              sizes={sizes}
              colors={colors}
              selectedBrands={selectedBrands}
              selectedSizes={selectedSizes}
              selectedColors={selectedColors}
              priceRange={priceRange}
              onToggleBrand={toggleBrand}
              onToggleSize={toggleSize}
              onToggleColor={toggleColor}
              onPriceChange={setPriceRange}
              isMobile={true}
              onClose={() => setIsMobileFilterOpen(false)}
            />
          </div>
        </div>
      )}

      <CartSidebar
  isOpen={isCartOpen}
  cartItems={cartItems}
  onClose={() => setIsCartOpen(false)}
  onUpdateQuantity={updateCartItemQuantity}
  onClearCart={clearCart}
/>

    </div>
  );
};

export default App;
